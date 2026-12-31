#!/bin/sh
# Makes the 800px and 1080px copies of the project images; skips the ones that are up to date.
# Needs cwebp (brew install webp).
set -e
cd "$(dirname "$0")/../src/assets/projects"

for width in 800 1080; do
  mkdir -p "$width"
  for image in *.webp; do
    if [ ! "$width/$image" -nt "$image" ]; then
      cwebp -quiet -q 75 -m 6 -resize "$width" 0 "$image" -o "$width/$image"
      echo "$width/$image"
    fi
  done
done
