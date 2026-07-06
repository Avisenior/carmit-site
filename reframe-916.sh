#!/bin/bash
# ממיר את כל סרטוני המסע ל-9:16 אנכי (Higgsfield reframe) — רץ סדרתית
HF="/c/Users/avise/AppData/Roaming/npm/node_modules/@higgsfield/cli/vendor/hf.exe"
SRC="/c/Users/avise/Downloads/אתר לכרמית/carmit-landing/public/videos"
OUT="/c/Users/avise/Downloads/אתר לכרמית/carmit-landing/journey-raw/916"
mkdir -p "$OUT"
for v in j0_hero jA_entry jB_kitchen jC_living jD_bedroom jE_garden jF_garden_loop; do
  if [ -f "$OUT/${v}_916.mp4" ]; then echo "SKIP $v (exists)"; continue; fi
  echo "=== REFRAME $v ==="
  url=$("$HF" generate workflow reframe --video "$SRC/$v.mp4" --aspect-ratio 9:16 --resolution 1080p --wait 2>&1 | tail -1)
  echo "$v -> $url"
  if [[ "$url" == https://* ]]; then
    curl -s -o "$OUT/${v}_916.mp4" "$url" && echo "downloaded $(du -h "$OUT/${v}_916.mp4" | cut -f1)"
  else
    echo "FAILED: $v"
  fi
done
echo "=== ALL DONE ==="
ls -la "$OUT"
