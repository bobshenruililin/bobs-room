#!/usr/bin/env bash
set -euo pipefail

# Keep the sprite's original pixels and aspect so the room coordinates stay valid.
cd -- "$(dirname -- "${BASH_SOURCE[0]}")"
mkdir -p grid/figures grid/figures-detail
convert world-building.webp -strip -define webp:method=6 -quality 60 grid/world.webp
convert world-building.webp -resize 640x -strip -define webp:method=6 -quality 60 grid/world-phone.webp

# The expanded room uses the full-size original figures.
for figure in p03b p09 p15 p19 p21 p26b p34 p40b p52 p54 p63 p67b p76 p85; do
  convert "figures/${figure}.webp" -resize 'x380>' -strip -define webp:method=6 -quality 72 "grid/figures/${figure}.webp"
  if [[ $figure != p03b ]]; then
    convert "figures/${figure}.webp" -resize 'x640>' -strip -define webp:method=6 -quality 78 "grid/figures-detail/${figure}.webp"
  fi
done

# Register the outlined gallery master as one plate, so both gestures stay aligned.
convert gallery/wide.webp -resize '960x>' -strip -define webp:method=6 -quality 82 grid/gallery.webp

# Load the largest phone tile and opening sky at their displayed size.
convert world-building.webp -crop 920x228+40+22 +repage -resize 640x -strip -define webp:method=6 -quality 66 grid/roof-phone.webp
convert world-building.webp -crop 920x228+40+22 +repage -strip -define webp:method=6 -quality 76 grid/roof-native.webp
convert ../round4/films/opening/phone-start.jpg -filter Lanczos -resize 400x -strip -define webp:method=6 -quality 48 grid/opening-phone.webp
convert ../round4/films/opening/wide-start.jpg -filter Lanczos -resize 768x -strip -define webp:method=6 -quality 48 grid/opening-wide.webp
