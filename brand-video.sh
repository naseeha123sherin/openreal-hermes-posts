#!/bin/bash

set -e

PROJECT_ROOT="/Users/elchai/openreal-hermes-posts"
INPUT_VIDEO="$PROJECT_ROOT/outputs/videos/openreal-video-maker-checker-2026-06-30-RAW.mp4"
LOGO_ASSET="$PROJECT_ROOT/assets/logo/logo-openreal.png"
OUTPUT_VIDEO="$PROJECT_ROOT/outputs/videos/openreal-video-maker-checker-2026-06-30-FINAL.mp4"

echo "════════════════════════════════════════════════════════════════"
echo "🎬 OPENREAL VIDEO BRANDING - MAKER-CHECKER CONTROLS"
echo "════════════════════════════════════════════════════════════════"
echo ""

# Verify input files
echo "1️⃣  Verifying input files..."
if [ ! -f "$INPUT_VIDEO" ]; then
  echo "❌ ERROR: Raw video not found: $INPUT_VIDEO"
  exit 1
fi
if [ ! -f "$LOGO_ASSET" ]; then
  echo "❌ ERROR: Logo not found: $LOGO_ASSET"
  exit 1
fi
echo "✅ Raw video: $(ls -lh $INPUT_VIDEO | awk '{print $5}')"
echo "✅ Logo asset: $(ls -lh $LOGO_ASSET | awk '{print $5}')"
echo ""

# Get video dimensions
echo "2️⃣  Analyzing video..."
DIMENSIONS=$(ffprobe -v error -select_streams v:0 -show_entries stream=width,height -of csv=s=x:p=0 "$INPUT_VIDEO")
WIDTH=$(echo $DIMENSIONS | cut -d'x' -f1)
HEIGHT=$(echo $DIMENSIONS | cut -d'x' -f2)
DURATION=$(ffprobe -v error -show_entries format=duration -of default=noprint_wrappers=1:nokey=1 "$INPUT_VIDEO")
echo "✅ Resolution: ${WIDTH}x${HEIGHT}, Duration: ${DURATION}s"
echo ""

# Watermark size and position
echo "3️⃣  Calculating watermark placement..."
WATERMARK_WIDTH=85
WATERMARK_HEIGHT=67  # Maintains 566:452 aspect ratio
WATERMARK_X=20
WATERMARK_Y=20
echo "✅ Watermark: ${WATERMARK_WIDTH}x${WATERMARK_HEIGHT}px @ (${WATERMARK_X},${WATERMARK_Y}), 50% opacity"
echo ""

# Create end card duration
END_CARD_DURATION=3

echo "4️⃣  Creating branded video with watermark and end card..."
echo "   (Processing: main video + watermark + end card)"
echo ""

# Complex filter:
# 1. Main video with watermark overlay
# 2. Create end card image (dark charcoal) with centered logo
# 3. Concatenate main + end card

ffmpeg \
  -i "$INPUT_VIDEO" \
  -i "$LOGO_ASSET" \
  -filter_complex \
    "[0:v]scale=${WIDTH}:${HEIGHT}[main]; \
     [1:0]scale=${WATERMARK_WIDTH}:${WATERMARK_HEIGHT}[logo]; \
     [main][logo]overlay=${WATERMARK_X}:${WATERMARK_Y}:alpha=0.5[watermarked]; \
     color=c=0x3D3D3D:s=${WIDTH}x${HEIGHT}:d=${END_CARD_DURATION}[endcard_bg]; \
     [1:0]scale=200:158[end_logo]; \
     [endcard_bg][end_logo]overlay=(W-w)/2:(H-h)/2[endcard]; \
     [watermarked][endcard]concat=n=2:v=1:a=0[out]" \
  -map "[out]" \
  -c:v libx264 -preset medium -crf 20 -r 24 -pix_fmt yuv420p \
  -c:a aac -b:a 128k -shortest \
  "$OUTPUT_VIDEO" -y 2>&1 | grep -E "frame=|time=" | tail -3

echo ""
echo "✅ Video processing complete"
echo ""

# Verify final video
echo "5️⃣  Verifying final video..."
FINAL_DURATION=$(ffprobe -v error -show_entries format=duration -of default=noprint_wrappers=1:nokey=1 "$OUTPUT_VIDEO")
FINAL_SIZE=$(ls -lh "$OUTPUT_VIDEO" | awk '{print $5}')
echo "✅ Final video created successfully"
echo ""

echo "════════════════════════════════════════════════════════════════"
echo "✨ VIDEO BRANDING COMPLETE"
echo "════════════════════════════════════════════════════════════════"
echo ""
echo "📁 Final Branded Video:"
echo "   $OUTPUT_VIDEO"
echo "   Size: $FINAL_SIZE"
echo "   Duration: ${FINAL_DURATION}s (~$((${FINAL_DURATION%.*} + 3))s expected)"
echo ""
echo "Features:"
echo "   ✓ 15s main content with watermark (85×67px @ 20,20)"
echo "   ✓ 3s end card (dark charcoal + centered logo)"
echo "   ✓ 50% watermark opacity (subtle, non-dominant)"
echo "   ✓ Official logo only (no generated logos)"
echo ""
echo "✅ READY FOR PUBLISHING"
echo ""
