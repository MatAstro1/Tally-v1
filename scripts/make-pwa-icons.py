"""Draw Tally's PWA icons with the stdlib only, so GitHub Actions can run it."""

import struct
import zlib
from pathlib import Path

OUT = Path(__file__).resolve().parents[1] / "pages" / "public"


def chunk(tag: bytes, data: bytes) -> bytes:
    return struct.pack(">I", len(data)) + tag + data + struct.pack(">I", zlib.crc32(tag + data) & 0xFFFFFFFF)


def write_png(path: Path, size: int, pixels: bytearray) -> None:
    raw = b"".join(b"\x00" + pixels[y * size * 4 : (y + 1) * size * 4] for y in range(size))
    ihdr = struct.pack(">IIBBBBB", size, size, 8, 6, 0, 0, 0)
    png = b"\x89PNG\r\n\x1a\n" + chunk(b"IHDR", ihdr) + chunk(b"IDAT", zlib.compress(raw, 9)) + chunk(b"IEND", b"")
    path.write_bytes(png)


def icon(size: int, pad: int = 0) -> bytearray:
    pixels = bytearray(size * size * 4)
    inner = size - pad * 2
    scale = inner / 32
    radius = 8 * scale

    def set_px(x: int, y: int, color: tuple[int, int, int, int]) -> None:
        if x < 0 or y < 0 or x >= size or y >= size:
            return
        i = (y * size + x) * 4
        pixels[i : i + 4] = bytes(color)

    def fill_round_rect(x0: float, y0: float, x1: float, y1: float, rad: float, color: tuple[int, int, int, int]) -> None:
        rad = max(0.0, min(rad, (x1 - x0) / 2, (y1 - y0) / 2))
        for y in range(int(y0), int(y1) + 1):
            for x in range(int(x0), int(x1) + 1):
                cx = min(max(x + 0.5, x0 + rad), x1 - rad)
                cy = min(max(y + 0.5, y0 + rad), y1 - rad)
                dx = x + 0.5 - cx
                dy = y + 0.5 - cy
                if dx * dx + dy * dy <= rad * rad + 0.25:
                    set_px(x, y, color)

    fill_round_rect(pad, pad, pad + inner - 1, pad + inner - 1, radius, (26, 25, 21, 255))

    def bar(x: float, y: float, w: float, h: float, color: tuple[int, int, int, int]) -> None:
        fill_round_rect(
            pad + x * scale,
            pad + y * scale,
            pad + (x + w) * scale,
            pad + (y + h) * scale,
            max(1.0, 1.6 * scale),
            color,
        )

    bar(7, 9, 18, 3.2, (243, 240, 232, 255))
    bar(7, 14.4, 13, 3.2, (243, 240, 232, 255))
    bar(7, 19.8, 8, 3.2, (61, 107, 82, 255))
    return pixels


def main() -> None:
    OUT.mkdir(parents=True, exist_ok=True)
    write_png(OUT / "icon-192.png", 192, icon(192))
    write_png(OUT / "icon-512.png", 512, icon(512))
    write_png(OUT / "icon-maskable.png", 512, icon(512, pad=int(512 * 0.1)))


if __name__ == "__main__":
    main()
