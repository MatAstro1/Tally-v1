"""Draw Tally's PWA icons with the stdlib only, so GitHub Actions can run it.

Android home screens use the maskable icon, which has to be opaque to the
edges or the launcher paints a white plate behind it. The monochrome icon
is only used when themed icons are turned on (One UI's color palette, and
the same Android setting elsewhere). Everyone else keeps the normal icon.
"""

import struct
import zlib
from pathlib import Path

OUT = Path(__file__).resolve().parents[1] / "pages" / "public"

INK = (26, 25, 21, 255)
CREAM = (243, 240, 232, 255)
SAGE = (61, 107, 82, 255)
BLACK = (0, 0, 0, 255)


def chunk(tag: bytes, data: bytes) -> bytes:
    return struct.pack(">I", len(data)) + tag + data + struct.pack(">I", zlib.crc32(tag + data) & 0xFFFFFFFF)


def write_png(path: Path, size: int, pixels: bytearray) -> None:
    raw = b"".join(b"\x00" + pixels[y * size * 4 : (y + 1) * size * 4] for y in range(size))
    ihdr = struct.pack(">IIBBBBB", size, size, 8, 6, 0, 0, 0)
    png = b"\x89PNG\r\n\x1a\n" + chunk(b"IHDR", ihdr) + chunk(b"IDAT", zlib.compress(raw, 9)) + chunk(b"IEND", b"")
    path.write_bytes(png)


def paint_round_rect(pixels: bytearray, size: int, x0: float, y0: float, x1: float, y1: float, rad: float, color: tuple[int, int, int, int]) -> None:
    rad = max(0.0, min(rad, (x1 - x0) / 2, (y1 - y0) / 2))
    left = max(0, int(x0) - 1)
    top = max(0, int(y0) - 1)
    right = min(size - 1, int(x1) + 1)
    bottom = min(size - 1, int(y1) + 1)
    cr, cg, cb, ca = color
    for y in range(top, bottom + 1):
        for x in range(left, right + 1):
            cover = 0
            for sy in (0.25, 0.75):
                for sx in (0.25, 0.75):
                    px = x + sx
                    py = y + sy
                    cx = min(max(px, x0 + rad), x1 - rad)
                    cy = min(max(py, y0 + rad), y1 - rad)
                    dx = px - cx
                    dy = py - cy
                    if dx * dx + dy * dy <= rad * rad:
                        cover += 1
            if cover == 0:
                continue
            i = (y * size + x) * 4
            src_a = (ca / 255) * (cover / 4)
            dst_a = pixels[i + 3] / 255
            out_a = src_a + dst_a * (1 - src_a)
            if out_a <= 0:
                continue
            for channel, src in enumerate((cr / 255, cg / 255, cb / 255)):
                dst = pixels[i + channel] / 255
                pixels[i + channel] = int(round((src * src_a + dst * dst_a * (1 - src_a)) / out_a * 255))
            pixels[i + 3] = int(round(out_a * 255))


def draw_bars(pixels: bytearray, size: int, colors: tuple[tuple[int, int, int, int], ...]) -> None:
    scale = size / 32
    def bar(x: float, y: float, w: float, h: float, color: tuple[int, int, int, int]) -> None:
        paint_round_rect(pixels, size, x * scale, y * scale, (x + w) * scale, (y + h) * scale, 1.6 * scale, color)

    bar(7, 9, 18, 3.2, colors[0])
    bar(7, 14.4, 13, 3.2, colors[1])
    bar(7, 19.8, 8, 3.2, colors[2])


def any_icon(size: int) -> bytearray:
    pixels = bytearray(size * size * 4)
    radius = size * (8 / 32)
    paint_round_rect(pixels, size, 0.5, 0.5, size - 0.5, size - 0.5, radius, INK)
    draw_bars(pixels, size, (CREAM, CREAM, SAGE))
    return pixels


def maskable_icon(size: int) -> bytearray:
    pixels = bytearray(INK) * (size * size)
    draw_bars(pixels, size, (CREAM, CREAM, SAGE))
    return pixels


def monochrome_icon(size: int) -> bytearray:
    pixels = bytearray(size * size * 4)
    draw_bars(pixels, size, (BLACK, BLACK, BLACK))
    return pixels


def main() -> None:
    OUT.mkdir(parents=True, exist_ok=True)
    write_png(OUT / "icon-192.png", 192, any_icon(192))
    write_png(OUT / "icon-512.png", 512, any_icon(512))
    write_png(OUT / "icon-maskable-192.png", 192, maskable_icon(192))
    write_png(OUT / "icon-maskable.png", 512, maskable_icon(512))
    write_png(OUT / "icon-monochrome-192.png", 192, monochrome_icon(192))
    write_png(OUT / "icon-monochrome.png", 512, monochrome_icon(512))


if __name__ == "__main__":
    main()
