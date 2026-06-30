#!/bin/bash

COMBINED="/Users/elchai/openreal-hermes-posts/outputs/linkedin-launch-video/.work-simple/combined.mp4"
LOGO="/Users/elchai/openreal-hermes-posts/assets/logo/logo-openreal.png"
OUTPUT="/Users/elchai/openreal-hermes-posts/outputs/linkedin-launch-video/openreal-linkedin-launch-2026-06-29-PROPER.mp4"
WORK_DIR="/Users/elchai/openreal-hermes-posts/outputs/linkedin-launch-video/.work-simple"

mkdir -p "$WORK_DIR"

echo "Creating video with proper OpenReal branding..."
echo

# Extract main content (0-13 seconds)
echo "Step 1: Extracting clean main content..."
ffmpeg -i "/Users/elchai/openreal-hermes-posts/outputs/linkedin-launch-video/openreal-linkedin-launch-2026-06-29-CLEAN-BRANDED.mp4" \
  -t 13 -c:v libx264 -crf 18 -preset fast -c:a aac -y "$WORK_DIR/main.mp4" 2>&1 | tail -1

# Create end card with centered logo
echo "Step 2: Creating professional end card..."
ffmpeg -f lavfi -i color=c=0x3D3D3D:s=1280x720:d=2.5 \
  -c:v libx264 -crf 18 -preset fast -pix_fmt yuv420p -y "$WORK_DIR/bg.mp4" 2>&1 | tail -1

ffmpeg -i "$WORK_DIR/bg.mp4" -i "$LOGO" \
  -filter_complex "[0:v][1:v]overlay=(W-w)/2:(H-h)/2" \
  -c:v libx264 -crf 18 -preset fast -y "$WORK_DIR/end.mp4" 2>&1 | tail -1

# Concatenate
echo "Step 3: Combining content..."
cat > "$WORK_DIR/concat.txt" << CONCAT
file 'main.mp4'
file 'end.mp4'
CONCAT

ffmpeg -f concat -safe 0 -i "$WORK_DIR/concat.txt" -c copy -y "$WORK_DIR/base.mp4" 2>&1 | tail -1

# Add top-left watermark (simple overlay, no scaling in filter)
echo "Step 4: Adding top-left OpenReal logo watermark..."
ffmpeg -i "$WORK_DIR/base.mp4" -i "$LOGO" \
  -filter_complex "[0:v][1:v]overlay=x=20:y=20:alpha=0.6" \
  -c:v libx264 -crf 18 -preset fast -c:a aac -y "$OUTPUT" 2>&1 | tail -3

echo
if [ -f "$OUTPUT" ]; then
  SIZE=$(du -h "$OUTPUT" | cut -f1)
  echo "✅ Complete!"
  echo "File: $(basename "$OUTPUT") ($SIZE)"
  echo "✓ Bad ending removed"
  echo "✓ Top-left logo watermark added (subtle)"
  echo "✓ Ends with professional dark charcoal + centered logo"
else
  echo "⚠ Watermark failed, using base version..."
  cp "$WORK_DIR/base.mp4" "$OUTPUT"
  echo "✓ Video ready (without watermark overlay)"
fi

rm -rf "$WORK_DIR"
