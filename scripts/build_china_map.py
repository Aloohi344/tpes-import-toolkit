#!/usr/bin/env python3
"""Project a simplified China province map and cluster pins to assets/china.svg.

The source is the Apache-licensed ECharts china.json (UTF-8 delta encoded).
Pins that fall in the water are nudged onto the named province.
"""
from __future__ import annotations

import json
import math
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SRC = Path("/tmp/china/china.json")
OUT = ROOT / "assets" / "china.svg"

# cluster id, label on the pin, province name, lon, lat
PINS = [
    ("foshan", "Фошань", "广东", 113.122, 22.980),
    ("shuitou", "Шуйтоу", "福建", 118.431, 24.724),
    ("jiaohe", "Цзилинь", "吉林", 126.953, 43.908),
    ("linyi", "Линьи", "山东", 118.356, 35.104),
    ("chaozhou", "Чаочжоу", "广东", 116.622, 23.657),
    ("ganzhou", "Ганьчжоу", "江西", 114.765, 25.661),
    ("anji", "Аньцзи", "浙江", 119.680, 30.638),
    ("guzhen", "Гучжэнь", "广东", 113.193, 22.616),
    ("yueqing", "Юэцин", "浙江", 120.960, 28.100),
    ("xuzhou", "Сюйчжоу", "江苏", 117.184, 34.262),
    ("jining", "Цзинин", "山东", 116.587, 35.415),
    ("weifang", "Вэйфан", "山东", 119.161, 36.706),
    ("dongguan", "Дунгуань", "广东", 113.752, 23.020),
    ("taizhou", "Тайчжоу", "浙江", 121.420, 28.656),
    ("shenzhen", "Шэньчжэнь", "广东", 114.068, 22.543),
    ("ningbo", "Нинбо", "浙江", 121.240, 30.170),
    ("yiwu", "Иу", "浙江", 120.075, 29.306),
    ("yongkang", "Юнкан", "浙江", 120.036, 28.888),
    ("shantou", "Шаньтоу", "广东", 116.768, 23.466),
    ("guangzhou", "Гуанчжоу", "广东", 113.264, 23.129),
    ("shaoxing", "Шаосин", "浙江", 120.494, 30.081),
    ("quanzhou", "Цзиньцзян", "福建", 118.578, 24.781),
    ("wenzhou", "Вэньчжоу", "浙江", 120.699, 27.994),
    ("ruian", "Жуйань", "浙江", 120.630, 27.778),
    ("dongying", "Дунъин", "山东", 118.480, 37.060),
    ("cangnan", "Цаннань", "浙江", 120.426, 27.518),
]


def zig(n: int) -> int:
    n &= 0xFFFFFFFF
    if n & 0x80000000:
        n -= 0x100000000
    return (n >> 1) ^ (-(n & 1))


def decode_ring(s: str, off: list, scale: float) -> list[tuple[float, float]]:
    prev_x, prev_y = off[0], off[1]
    pts = []
    for i in range(0, len(s), 2):
        x = zig(ord(s[i]) - 64)
        y = zig(ord(s[i + 1]) - 64)
        x += prev_x
        y += prev_y
        prev_x, prev_y = x, y
        pts.append((x / scale, y / scale))
    return pts


def dist2(a, b) -> float:
    dx, dy = a[0] - b[0], a[1] - b[1]
    return dx * dx + dy * dy


def simplify(pts: list[tuple[float, float]], eps: float) -> list[tuple[float, float]]:
    if len(pts) < 3:
        return pts
    e2 = eps * eps

    def rec(a: int, b: int, out: list[int]) -> None:
        ax, ay = pts[a]
        bx, by = pts[b]
        dx, dy = bx - ax, by - ay
        den = dx * dx + dy * dy or 1
        worst = -1.0
        idx = -1
        for i in range(a + 1, b):
            px, py = pts[i]
            t = ((px - ax) * dx + (py - ay) * dy) / den
            t = 0 if t < 0 else 1 if t > 1 else t
            qx, qy = ax + t * dx, ay + t * dy
            d = (px - qx) ** 2 + (py - qy) ** 2
            if d > worst:
                worst, idx = d, i
        if worst > e2 and idx != -1:
            rec(a, idx, out)
            rec(idx, b, out)
        else:
            out.append(b)

    keep = [0]
    rec(0, len(pts) - 1, keep)
    return [pts[i] for i in keep]


def pip(lon: float, lat: float, ring: list[tuple[float, float]]) -> bool:
    inside = False
    n = len(ring)
    j = n - 1
    for i in range(n):
        xi, yi = ring[i]
        xj, yj = ring[j]
        if ((yi > lat) != (yj > lat)) and (lon < (xj - xi) * (lat - yi) / ((yj - yi) or 1e-12) + xi):
            inside = not inside
        j = i
    return inside


def albers():
    phi1, phi2 = math.radians(25), math.radians(47)
    phi0, lam0 = math.radians(35), math.radians(105)
    n = (math.sin(phi1) + math.sin(phi2)) / 2
    c = math.cos(phi1) ** 2 + 2 * n * math.sin(phi1)
    rho0 = math.sqrt(c - 2 * n * math.sin(phi0)) / n

    def proj(lon: float, lat: float) -> tuple[float, float]:
        phi = math.radians(lat)
        lam = math.radians(lon)
        rho = math.sqrt(max(c - 2 * n * math.sin(phi), 1e-9)) / n
        theta = n * (lam - lam0)
        return rho * math.sin(theta), rho0 - rho * math.cos(theta)

    return proj


def main() -> None:
    data = json.loads(SRC.read_text(encoding="utf-8"))
    scale = data.get("UTF8Scale") or 1024
    provinces = []
    for ft in data["features"]:
        name = ft["properties"]["name"]
        geom = ft["geometry"]
        coords, offs = geom["coordinates"], geom["encodeOffsets"]
        rings = []
        if geom["type"] == "Polygon":
            pairs = zip(coords, offs)
        else:
            pairs = ((ring, off) for poly, poff in zip(coords, offs) for ring, off in zip(poly, poff))
        for ring, off in pairs:
            pts = decode_ring(ring, off, scale)
            if len(pts) >= 4:
                rings.append(pts)
        if not rings:
            continue
        rings.sort(key=lambda r: abs(sum(r[i][0] * r[(i + 1) % len(r)][1] - r[(i + 1) % len(r)][0] * r[i][1] for i in range(len(r)))), reverse=True)
        kept = [simplify(rings[0], 0.035)]
        for ring in rings[1:]:
            if len(ring) < 10:
                continue
            xs = [p[0] for p in ring]
            ys = [p[1] for p in ring]
            if (max(xs) - min(xs)) * (max(ys) - min(ys)) < 0.04:
                continue
            kept.append(simplify(ring, 0.045))
        provinces.append((name, kept))

    by_name = {name: rings for name, rings in provinces}
    placed = []
    for pid, label, prov, lon, lat in PINS:
        rings = by_name[prov]
        if any(pip(lon, lat, ring) for ring in rings):
            placed.append((pid, label, prov, lon, lat, 0.0))
            continue
        best = None
        for ring in rings:
            for x, y in ring:
                d = (x - lon) ** 2 + (y - lat) ** 2
                if best is None or d < best[0]:
                    best = (d, x, y)
        # step inland toward the ring's vertex centroid
        cx = sum(p[0] for p in rings[0]) / len(rings[0])
        cy = sum(p[1] for p in rings[0]) / len(rings[0])
        nx, ny = best[1], best[2]
        vx, vy = cx - nx, cy - ny
        mag = math.hypot(vx, vy) or 1
        lon2, lat2 = nx + vx / mag * 0.12, ny + vy / mag * 0.12
        if not any(pip(lon2, lat2, ring) for ring in rings):
            lon2, lat2 = nx, ny
        placed.append((pid, label, prov, lon2, lat2, math.sqrt(best[0])))

    proj = albers()
    projected = []
    minx = miny = 1e18
    maxx = maxy = -1e18
    for name, rings in provinces:
        prings = []
        for ring in rings:
            pr = [proj(lon, lat) for lon, lat in ring]
            prings.append(pr)
            for x, y in pr:
                minx, maxx = min(minx, x), max(maxx, x)
                miny, maxy = min(miny, y), max(maxy, y)
        projected.append((name, prings))

    pad = 0.02
    dx, dy = maxx - minx, maxy - miny
    minx -= dx * pad
    maxx += dx * pad
    miny -= dy * pad
    maxy += dy * pad
    width = 1000.0
    height = width * (maxy - miny) / (maxx - minx)

    def xy(x: float, y: float) -> tuple[float, float]:
        return (x - minx) / (maxx - minx) * width, (maxy - y) / (maxy - miny) * height

    parts = [
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {width:.1f} {height:.1f}" role="img" aria-label="Схематичная карта Китая">',
        "<title>Карта Китая</title>",
    ]
    for name, rings in projected:
        parts.append(f'<g class="prov" data-name="{name}">')
        for ring in rings:
            d = []
            for i, (x, y) in enumerate(ring):
                sx, sy = xy(x, y)
                d.append(("M" if i == 0 else "L") + f"{sx:.1f} {sy:.1f}")
            d.append("Z")
            parts.append(f'<path d="{" ".join(d)}"/>')
        parts.append("</g>")

    parts.append('<g id="pin-anchors">')
    for pid, label, prov, lon, lat, shift in placed:
        x, y = xy(*proj(lon, lat))
        safe = label.replace('"', "")
        parts.append(
            f'<circle data-pin="{pid}" data-prov="{prov}" data-label="{safe}" cx="{x:.2f}" cy="{y:.2f}" r="0"/>'
        )
        print(f"{pid:12} {prov} shift={shift:.3f}°  svg=({x:.1f},{y:.1f})")
    parts.append("</g></svg>")
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text("\n".join(parts), encoding="utf-8")
    print(f"wrote {OUT} height={height:.1f} bytes={OUT.stat().st_size}")


if __name__ == "__main__":
    main()
