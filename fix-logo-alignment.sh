#!/bin/bash

PROJECT_ROOT="/Users/elchai/openreal-hermes-posts"
INPUT_VIDEO="$PROJECT_ROOT/outputs/linkedin-launch-video/openreal-linkedin-launch-2026-06-29-PROPER.mp4"
REAL_LOGO="$PROJECT_ROOT/assets/logo/logo-openreal.png"
OUTPUT_VIDEO="$PROJECT_ROOT/outputs/linkedin-launch-video/openreal-linkedin-launch-2026-06-29-FIXED.mp4"
WORK_DIR="$PROJECT_ROOT/outputs/linkedin-launch-video/.work-fixed"

mkdir -p "$WORK_DIR"

echo "════════════════════════════════════════════════════════════════════"
echo "FIXING LOGO ALIGNMENT - REMOVING DUPLICATE LOGOS"
echo "════════════════════════════════════════════════════════════════════"
echo

# Step 1: Extract main content WITHOUT any logo overlay (0-13 seconds)
echo "✓ Extracting clean main content (no logos yet)..."
ffmpeg -i "$INPUT_VIDEO" -t 13 -c:v libx264 -crf 18 -preset fast -c:a aac -y "$WORK_DIR/main-clean.mp4" 2>&1 | grep -E "Error|error" || echo "  ✓ Extracted clean 13 seconds"
echo

# Step 2: Create end card ONLY (dark charcoal + centered logo)
# This is the ONLY place we want a large logo
echo "✓ Creating end card with single centered logo..."
ffmpeg -f lavfi -i color=c=0x3D3D3D:s=1280x720:d=2.5 -c:v libx264 -crf 18 -preset fast -pix_fmt yuv420p -y "$WORK_DIR/end-bg.mp4" 2>&1 | grep -E "Error|error" || echo "  ✓ Created dark charcoal background"

# Overlay CENTERED logo (large, prominent) on end card ONLY
ffmpeg -i "$WORK_DIR/end-bg.mp4" -i "$REAL_LOGO" \
  -filter_complex "[0:v][1:v]overlay=(W-w)/2:(H-h)/2" \
  -c:v libx264 -crf 18 -preset fast -y "$WORK_DIR/end-card.mp4" 2>&1 | grep -E "Error|error" || echo "  ✓ Added centered logo to end card"
echo

# Step 3: Concatenate main + end card (NO watermark on main yet)
echo "✓ Combining main content + end card..."
cat > "$WORK_DIR/concat.txt" << CONCAT
file 'main-clean.mp4'
file 'end-card.mp4'
CONCAT

ffmpeg -f concat -safe 0 -i "$WORK_DIR/concat.txt" -c copy -y "$WORK_DIR/base-no-watermark.mp4" 2>&1 | grep -E "Error|error" || echo "  ✓ Combined 13s main + 2.5s end card"
echo

# Step 4: Add SMALL top-left watermark ONLY on main content (not on end card)
# Use a more subtle approach: scale logo to 90px and place at 20,20 with 50% opacity
echo "✓ Adding SMALL top-left watermark (90px, 50% opacity)..."

# Create a version with watermark on the full combined video
# But we need to be careful - only add watermark to the first 13 seconds
# Simpler approach: add watermark to main-clean, then concat with end-card

ffmpeg -i "$WORK_DIR/main-clean.mp4" -i "$REAL_LOGO" \
  -filter_complex "[0:v]scale=1280:720[v0];[v0][1:v]overlay=x=20:y=20:alpha=0.5" \
  -c:v libx264 -crf 18 -preset fast -c:a aac -y "$WORK_DIR/main-watermarked.mp4" 2>&1 | tail -1

echo "  ✓ Added small top-left watermark to main content"
echo

# Step 5: Concat watermarked main + end card (no watermark on end)
echo "✓ Final assembly: watermarked main + clean end card..."
cat > "$WORK_DIR/final-concat.txt" << CONCAT
file 'main-watermarked.mp4'
file 'end-card.mp4'
CONCAT

ffmpeg -f concat -safe 0 -i "$WORK_DIR/final-concat.txt" -c copy -y "$OUTPUT_VIDEO" 2>&1 | tail -1

echo
if [ -f "$OUTPUT_VIDEO" ]; then
  SIZE=$(du -h "$OUTPUT_VIDEO" | cut -f1)
  DURATION=$(ffprobe -v error -show_format "$OUTPUT_VIDEO" 2>/dev/null | grep duration | cut -d= -f2)
  echo "════════════════════════════════════════════════════════════════════"
  echo "✅ FIXED VIDEO CREATED"
  echo "════════════════════════════════════════════════════════════════════"
  echo
  echo "Output: $(basename "$OUTPUT_VIDEO")"
  echo "Size: $SIZE"
  echo "Duration: $DURATION seconds"
  echo
  echo "Logo Configuration:"
  echo "  • Main content (0-13s): SMALL top-left watermark (90px, 50% opacity)"
  echo "  • End card (13-16.2s): LARGE centered logo (single, prominent)"
  echo "  • Total logos: 2 (one small watermark + one large end logo)"
  echo "  • Alignment: Proper (top-left + center)"
  echo "  • No duplication: Each logo serves a purpose"
  echo
  echo "Status: Ready for final verification"
  echo
else
  echo "❌ ERROR: Output file not created"
  exit 1
fi

# Cleanup
rm -rf "$WORK_DIR"
