#!/usr/bin/env python3
"""Batch-convert raster images under assets/images to WebP."""

from __future__ import annotations

import argparse
import shutil
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
DEFAULT_TARGET = ROOT / "assets" / "images"
SUPPORTED_SUFFIXES = {".png", ".jpg", ".jpeg", ".bmp", ".tif", ".tiff"}


def detect_encoder(preferred: str | None = None) -> str:
    candidates = [preferred] if preferred else ["cwebp", "magick", "ffmpeg", "convert"]
    for name in candidates:
        if name and shutil.which(name):
            return name
    raise RuntimeError(
        "No supported WebP encoder found. Install one of: cwebp, ImageMagick (magick/convert), or ffmpeg."
    )


def build_command(
    encoder: str,
    src: Path,
    dst: Path,
    quality: int,
    lossless: bool,
) -> list[str]:
    if encoder == "cwebp":
        cmd = ["cwebp", "-quiet"]
        if lossless:
            cmd.append("-lossless")
        else:
            cmd.extend(["-q", str(quality)])
        cmd.extend([str(src), "-o", str(dst)])
        return cmd

    if encoder in {"magick", "convert"}:
        cmd = [encoder, str(src)]
        if lossless:
            cmd.extend(["-define", "webp:lossless=true"])
        else:
            cmd.extend(["-quality", str(quality)])
        cmd.append(str(dst))
        return cmd

    if encoder == "ffmpeg":
        cmd = ["ffmpeg", "-y", "-loglevel", "error", "-i", str(src), "-c:v", "libwebp"]
        if lossless:
            cmd.extend(["-lossless", "1"])
        else:
            cmd.extend(["-quality", str(quality)])
        cmd.append(str(dst))
        return cmd

    raise ValueError(f"Unsupported encoder: {encoder}")


def format_size(num_bytes: int) -> str:
    value = float(num_bytes)
    for unit in ("B", "KB", "MB", "GB"):
        if value < 1024 or unit == "GB":
            return f"{value:.1f} {unit}" if unit != "B" else f"{int(value)} B"
        value /= 1024
    return f"{num_bytes} B"


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser(
        description="Convert raster images (PNG/JPG/BMP/TIFF) to WebP."
    )
    parser.add_argument(
        "target",
        nargs="?",
        type=Path,
        default=DEFAULT_TARGET,
        help=f"Target directory or file (default: {DEFAULT_TARGET.relative_to(ROOT)})",
    )
    parser.add_argument(
        "-q",
        "--quality",
        type=int,
        default=85,
        help="WebP quality 0-100 for lossy encoding (default: 85)",
    )
    parser.add_argument(
        "--lossless",
        action="store_true",
        help="Use lossless WebP encoding",
    )
    parser.add_argument(
        "-d",
        "--delete-original",
        action="store_true",
        help="Delete original image after successful conversion",
    )
    parser.add_argument(
        "--skip-existing",
        action="store_true",
        help="Skip conversion if a .webp file with the same name already exists",
    )
    parser.add_argument(
        "-n",
        "--dry-run",
        action="store_true",
        help="Show files that would be converted without writing changes",
    )
    parser.add_argument(
        "--encoder",
        choices=["cwebp", "magick", "ffmpeg", "convert"],
        help="Force a specific encoder backend",
    )
    return parser.parse_args()


def collect_images(target: Path) -> list[Path]:
    if target.is_file():
        return [target] if target.suffix.lower() in SUPPORTED_SUFFIXES else []
    if not target.is_dir():
        raise FileNotFoundError(f"Target path does not exist: {target}")
    return sorted(
        p
        for p in target.rglob("*")
        if p.is_file() and p.suffix.lower() in SUPPORTED_SUFFIXES
    )


def main() -> int:
    args = parse_args()
    if not 0 <= args.quality <= 100:
        print("Error: --quality must be between 0 and 100.", file=sys.stderr)
        return 2

    target = args.target if args.target.is_absolute() else (Path.cwd() / args.target)
    try:
        encoder = detect_encoder(args.encoder)
        images = collect_images(target)
    except (RuntimeError, FileNotFoundError) as exc:
        print(f"Error: {exc}", file=sys.stderr)
        return 1

    if not images:
        print(f"No convertible images found under {target}.")
        return 0

    converted = 0
    skipped = 0
    failed = 0
    total_before = 0
    total_after = 0

    print(f"Encoder: {encoder} | Found: {len(images)} image(s)")

    for src in images:
        dst = src.with_suffix(".webp")
        rel_src = src.relative_to(ROOT) if src.is_relative_to(ROOT) else src
        rel_dst = dst.relative_to(ROOT) if dst.is_relative_to(ROOT) else dst

        if args.skip_existing and dst.exists():
            print(f"  [skip] {rel_src} ({rel_dst} already exists)")
            skipped += 1
            continue

        if args.dry_run:
            action = "convert + delete" if args.delete_original else "convert"
            print(f"  [dry-run:{action}] {rel_src} -> {rel_dst}")
            converted += 1
            continue

        cmd = build_command(encoder, src, dst, args.quality, args.lossless)
        result = subprocess.run(cmd, capture_output=True, text=True)
        if result.returncode != 0 or not dst.is_file() or dst.stat().st_size == 0:
            err = (result.stderr or result.stdout).strip() or "unknown error"
            print(f"  [fail] {rel_src}: {err}", file=sys.stderr)
            failed += 1
            continue

        before = src.stat().st_size
        after = dst.stat().st_size
        total_before += before
        total_after += after
        delta_pct = ((after - before) / before * 100) if before else 0.0

        deleted_note = ""
        if args.delete_original:
            src.unlink()
            deleted_note = " (deleted original)"

        print(
            f"  [ok] {rel_src} -> {rel_dst} "
            f"({format_size(before)} -> {format_size(after)}, {delta_pct:+.1f}%){deleted_note}"
        )
        converted += 1

    if args.dry_run:
        print(f"Done (dry-run): {converted} to convert, {skipped} skipped.")
    else:
        saved = total_before - total_after
        saved_pct = (saved / total_before * 100) if total_before else 0.0
        print(
            f"Done: {converted} converted, {skipped} skipped, {failed} failed. "
            f"Total: {format_size(total_before)} -> {format_size(total_after)} "
            f"(saved {format_size(max(saved, 0))}, {saved_pct:.1f}%)."
        )

    return 1 if failed else 0


if __name__ == "__main__":
    raise SystemExit(main())
