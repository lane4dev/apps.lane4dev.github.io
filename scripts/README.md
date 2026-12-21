# Scripts

## `convert_images_to_webp.py`

Batch-converts raster images (`.png`, `.jpg`, `.jpeg`, `.bmp`, `.tif`, `.tiff`) under `assets/images/` to `.webp`. Automatically skips `.webp` and `.svg` files.

### Requirements

Uses Python 3 standard library only and auto-detects an installed encoder in order: `cwebp` → `magick` → `ffmpeg` → `convert`.

### Usage

```bash
# Convert all raster images under assets/images/ (keeps originals)
python3 scripts/convert_images_to_webp.py

# Convert and delete originals after successful conversion
python3 scripts/convert_images_to_webp.py --delete-original

# Convert only a specific directory (e.g. Accounted For guide assets)
python3 scripts/convert_images_to_webp.py assets/images/accounted-for/guide --delete-original

# Preview without writing or deleting files
python3 scripts/convert_images_to_webp.py --dry-run

# Adjust lossy quality (0-100, default: 85) or use lossless encoding
python3 scripts/convert_images_to_webp.py -q 90
python3 scripts/convert_images_to_webp.py --lossless

# Skip files when a .webp with the same name already exists
python3 scripts/convert_images_to_webp.py --skip-existing
```

### Options

| Flag | Description |
| --- | --- |
| `target` | Optional target file or directory (default: `assets/images`) |
| `-q`, `--quality` | Lossy WebP quality `0`–`100` (default: `85`) |
| `--lossless` | Use lossless WebP encoding |
| `-d`, `--delete-original` | Delete source file after verifying `.webp` output |
| `--skip-existing` | Skip conversion if target `.webp` already exists |
| `-n`, `--dry-run` | Print planned actions without modifying files |
| `--encoder` | Force a specific backend (`cwebp`, `magick`, `ffmpeg`, `convert`) |

## `validate_site.py`

Checks that required pages exist and rejects unresolved `REPLACE_ME_*` placeholders before deployment.

```bash
python3 scripts/validate_site.py
```
