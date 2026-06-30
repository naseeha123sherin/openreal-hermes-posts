#!/bin/bash

PROJECT_ROOT="/Users/elchai/openreal-hermes-posts"
COMBINED_VIDEO="$PROJECT_ROOT/outputs/linkedin-launch-video/.work-clean-v2/combined-clean.mp4"
REAL_LOGO="$PROJECT_ROOT/assets/logo/logo-openreal.png"
OUTPUT_VIDEO="$PROJECT_ROOT/outputs/linkedin-launch-video/openreal-linkedin-launch-2026-06-29-CLEAN-BRANDED.mp4"
WORK_DIR="$PROJECT_ROOT/outputs/linkedin-launch-video/.work-clean-v2"

mkdir -p "$WORK_DIR"

echo "✓ Adding subtle logo watermark (top-right, ~120px, 50% opacity)..."

# Extract combined video (main + clean end card) if not already done
if [ ! -f "$COMBINED_VIDEO" ]; then
  echo "  Extracting main footage (0-13s)..."
  ffmpeg -i "$PROJECT_ROOT/outputs/linkedin-launch-video/openreal-linkedin-launch-2026-06-29-FINAL-BRANDED.mp4" \
    -t 13 -c:v libx264 -crf 18 -preset fast -c:a aac -y "$WORK_DIR/main.mp4" 2>&1 | tail -1
  
  echo "  Creating clean end card..."
  ffmpeg -f lavfi -i color=c=0x3D3D3D:s=1280x720:d=2 -c:v libx264 -crf 18 -preset fast -pix_fmt yuv420p -y "$WORK_DIR/bg.mp4" 2>&1 | tail -1
  ffmpeg -i "$WORK_DIR/bg.mp4" -i "$REAL_LOGO" -filter_complex "[0:v][1:v]overlay=(W-w)/2:(H-h)/2" -c:v libx264 -crf 18 -preset fast -y "$WORK_DIR/end.mp4" 2>&1 | tail -1
  
  cat > "$WORK_DIR/concat.txt" << CONCAT
file 'main.mp4'
file 'end.mp4'
CONCAT
  
  ffmpeg -f concat -safe 0 -i "$WORK_DIR/concat.txt" -c copy -y "$COMBINED_VIDEO" 2>&1 | tail -1
fi

# Add watermark using simple overlay (no scaling in filter)
# Position top-right: x = 1280 - 120 - 20 = 1140, y = 20
ffmpeg -i "$COMBINED_VIDEO" -i "$REAL_LOGO" \
  -filter_complex "[0:v][1:v]overlay=x=1140:y=20:alpha=0.5" \
  -c:v libx264 -crf 18 -preset fast -c:a aac -y "$OUTPUT_VIDEO" 2>&1 | grep -E "frame=" | tail -1

if [ -f "$OUTPUT_VIDEO" ]; then
  echo "  ✓ Watermark added successfully"
else
  echo "  ⚠ Watermark failed, using combined version"
  cp "$COMBINED_VIDEO" "$OUTPUT_VIDEO"
fi

rm -rf "$WORK_DIR"
echo "✓ Complete"
