#!/usr/bin/env bash
set -euo pipefail

# Keep the sprite's original pixels and aspect so the room coordinates stay valid.
cd -- "$(dirname -- "${BASH_SOURCE[0]}")"
mkdir -p grid/figures
convert world-building.webp -strip -define webp:method=6 -quality 60 grid/world.webp
convert world-building.webp -resize 640x -strip -define webp:method=6 -quality 60 grid/world-phone.webp

# The expanded room uses the full-size original figures.
for figure in p03b p09 p15 p19 p21 p26b p34 p40b p52 p54 p63 p67b p76 p85; do
  convert "figures/${figure}.webp" -resize 'x380>' -strip -define webp:method=6 -quality 72 "grid/figures/${figure}.webp"
done

# The gallery plate already contains Bob, so the grid displays it without a cutout.
convert ../round4/films/gallery/wide-start.jpg -resize '500x>' -strip -define webp:method=6 -quality 72 grid/gallery.webp
