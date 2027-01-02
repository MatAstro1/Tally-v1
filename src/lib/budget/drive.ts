const FILE_NAME = "tally-ledger.json";
const FILE_KEY = "tally-drive-file-id";
const SCOPE = "https://www.googleapis.com/auth/drive.file";

type TokenResponse = { access_token?: string; error?: string };

type Gis = {
  accounts: {
    oauth2: {
      initTokenClient: (config: {
        client_id: string;
        scope: string;
        hint?: string;
        login_hint?: string;
        callback: (response: TokenResponse) => void;
        error_callback?: (error: { message?: string }) => void;
      }) => { requestAccessToken: (options: { prompt: string }) => void };
    };
  };
};

declare global {
  interface Window {
    google?: Gis;
  }
}

function loadGis() {
  if (window.google?.accounts?.oauth2) return Promise.resolve();
  return new Promise<void>((resolve, reject) => {
    const existing = document.querySelector<HTMLScriptElement>('script[data-tally-gis="1"]');
    if (existing) {
      existing.addEventListener("load", () => resolve(), { once: true });
      existing.addEventListener("error", () => reject(new Error("Could not reach Google.")), { once: true });
      return;
    }
    const script = document.createElement("script");
    script.src = "https://accounts.google.com/gsi/client";
    script.async = true;
    script.dataset.tallyGis = "1";
    script.onload = () => resolve();
    script.onerror = () => reject(new Error("Could not reach Google."));
    document.head.appendChild(script);
  });
}

function requestToken(clientId: string, email: string) {
  return new Promise<string>((resolve, reject) => {
    const google = window.google;
    if (!google) {
      reject(new Error("Google sign-in did not load."));
      return;
    }
    const client = google.accounts.oauth2.initTokenClient({
      client_id: clientId,
      scope: SCOPE,
      login_hint: email || undefined,
      callback: (response) => {
        if (response.access_token) resolve(response.access_token);
        else reject(new Error("Google sign-in was cancelled."));
      },
      error_callback: (error) => reject(new Error(error.message || "Google sign-in failed.")),
    });
    client.requestAccessToken({ prompt: "" });
  });
}

async function drive(path: string, token: string, init?: RequestInit) {
  const response = await fetch(`https://www.googleapis.com${path}`, {
    ...init,
    headers: {
      Authorization: `Bearer ${token}`,
      ...(init?.headers ?? {}),
    },
  });
  if (response.status === 404) return null;
  if (!response.ok) {
    const detail = (await response.text()).replace(/\s+/g, " ").slice(0, 180);
    throw new Error(detail || "Google Drive refused that request.");
  }
  return response;
}

async function findFile(token: string) {
  const saved = localStorage.getItem(FILE_KEY);
  if (saved) {
    const check = await drive(`/drive/v3/files/${saved}?fields=id`, token);
    if (check) return saved;
    localStorage.removeItem(FILE_KEY);
  }
  const query = encodeURIComponent(`name = '${FILE_NAME}' and trashed = false`);
  const listed = await drive(`/drive/v3/files?q=${query}&spaces=drive&fields=files(id)&pageSize=1`, token);
  const body = (await listed?.json()) as { files?: { id: string }[] } | undefined;
  const id = body?.files?.[0]?.id ?? null;
  if (id) localStorage.setItem(FILE_KEY, id);
  return id;
}

if (typeof window !== "undefined") {
  void loadGis().catch(() => {});
}

export async function syncLedgerToDrive(json: string, clientId: string, email: string) {
  if (!clientId) {
    throw new Error("Add a Google client ID in Settings first. A Gmail address alone cannot open Drive.");
  }
  await loadGis();
  const token = await requestToken(clientId, email);
  const existing = await findFile(token);
  if (existing) {
    await drive(`/upload/drive/v3/files/${existing}?uploadType=media`, token, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: json,
    });
    return;
  }
  const boundary = "tally-ledger";
  const body = [
    `--${boundary}`,
    "Content-Type: application/json; charset=UTF-8",
    "",
    JSON.stringify({ name: FILE_NAME, mimeType: "application/json" }),
    `--${boundary}`,
    "Content-Type: application/json",
    "",
    json,
    `--${boundary}--`,
    "",
  ].join("\r\n");
  const created = await drive("/upload/drive/v3/files?uploadType=multipart&fields=id", token, {
    method: "POST",
    headers: { "Content-Type": `multipart/related; boundary=${boundary}` },
    body,
  });
  const file = (await created?.json()) as { id?: string } | undefined;
  if (file?.id) localStorage.setItem(FILE_KEY, file.id);
}

export async function loadLedgerFromDrive(clientId: string, email: string) {
  if (!clientId) {
    throw new Error("Add a Google client ID in Settings first. A Gmail address alone cannot open Drive.");
  }
  await loadGis();
  const token = await requestToken(clientId, email);
  const id = await findFile(token);
  if (!id) throw new Error("No tally-ledger.json in this Google account yet. Use Sync save first.");
  const file = await drive(`/drive/v3/files/${id}?alt=media`, token);
  return file?.text() ?? "";
}
