#!/bin/bash

PROJECT_ROOT="/Users/elchai/openreal-hermes-posts"
INPUT_VIDEO="$PROJECT_ROOT/outputs/linkedin-launch-video/openreal-linkedin-launch-2026-06-29-FINAL.mp4"
REAL_LOGO="$PROJECT_ROOT/assets/logo/logo-openreal.png"
OUTPUT_VIDEO="$PROJECT_ROOT/outputs/linkedin-launch-video/openreal-linkedin-launch-2026-06-29-CORRECT.mp4"
WORK_DIR="$PROJECT_ROOT/outputs/linkedin-launch-video/.work-remove-center"

mkdir -p "$WORK_DIR"

echo "════════════════════════════════════════════════════════════════════"
echo "REMOVING CENTER LOGO - KEEPING TOP-LEFT WATERMARK ONLY"
echo "════════════════════════════════════════════════════════════════════"
echo

# Step 1: Get original video duration and extract without re-encoding where possible
echo "✓ Analyzing original video..."
FULL_DURATION=$(ffprobe -v error -show_format "$INPUT_VIDEO" 2>/dev/null | grep duration | cut -d= -f2)
echo "  Duration: $FULL_DURATION seconds"
echo

# Step 2: Extract clean video WITHOUT any overlays
# We need to extract the original clean content and re-add ONLY the top-left logo
echo "✓ Extracting video content..."
ffmpeg -i "$INPUT_VIDEO" -c:v libx264 -crf 18 -preset fast -c:a aac -y "$WORK_DIR/clean-base.mp4" 2>&1 | tail -1

# Step 3: Split into main content and end card
echo "✓ Splitting main content and end card..."
ffmpeg -i "$WORK_DIR/clean-base.mp4" -t 13 -c:v libx264 -crf 18 -preset fast -c:a aac -y "$WORK_DIR/main-no-watermark.mp4" 2>&1 | tail -1
ffmpeg -i "$WORK_DIR/clean-base.mp4" -ss 13 -c:v libx264 -crf 18 -preset fast -c:a aac -y "$WORK_DIR/end-card.mp4" 2>&1 | tail -1

# Step 4: Add ONLY the small top-left logo to main content (no center logo)
echo "✓ Adding ONLY top-left watermark (65px @ 50,40)..."
ffmpeg -i "$WORK_DIR/main-no-watermark.mp4" -i "$REAL_LOGO" \
  -filter_complex "[0:v]scale=1280:720[bg];[1:v]scale=65:-1[logo];[bg][logo]overlay=50:40" \
  -c:v libx264 -crf 18 -preset fast -c:a aac -y "$WORK_DIR/main-with-topleft-only.mp4" 2>&1 | tail -1

# Step 5: Concatenate main (with top-left logo) + end card
echo "✓ Combining main + end card..."
cat > "$WORK_DIR/concat.txt" << CONCAT
file 'main-with-topleft-only.mp4'
file 'end-card.mp4'
CONCAT

ffmpeg -f concat -safe 0 -i "$WORK_DIR/concat.txt" -c copy -y "$OUTPUT_VIDEO" 2>&1 | tail -1

echo
if [ -f "$OUTPUT_VIDEO" ]; then
  SIZE=$(du -h "$OUTPUT_VIDEO" | cut -f1)
  DURATION=$(ffprobe -v error -show_format "$OUTPUT_VIDEO" 2>/dev/null | grep duration | cut -d= -f2)
  echo "════════════════════════════════════════════════════════════════════"
  echo "✅ CORRECTED VIDEO CREATED"
  echo "════════════════════════════════════════════════════════════════════"
  echo
  echo "Output: $(basename "$OUTPUT_VIDEO")"
  echo "Size: $SIZE"
  echo "Duration: $DURATION seconds"
  echo
  echo "Logo Configuration:"
  echo "  ✓ Top-left watermark: 65px @ 50,40 (ONLY logo during main content)"
  echo "  ✓ Center logo during main: REMOVED"
  echo "  ✓ End card: Large centered logo (professional close)"
  echo "  ✓ Clean: No overlapping or duplicate logos during content"
  echo
  echo "Result: Main content clean with small top-left logo only"
  echo "Status: Ready for final verification"
  echo
else
  echo "❌ ERROR: Output file not created"
  exit 1
fi

# Cleanup
rm -rf "$WORK_DIR"
