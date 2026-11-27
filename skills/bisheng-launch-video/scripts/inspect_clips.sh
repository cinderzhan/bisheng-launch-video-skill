#!/usr/bin/env bash
# Inspect a video clip (resolution, fps, duration) and generate a clean contact sheet
# Usage: ./inspect_clips.sh <video_path> <output_dir> [fps=1] [tile=4x4]

set -euo pipefail

VIDEO="${1:?Usage: $0 <video_path> <output_dir> [fps] [tile]}"
OUT_DIR="${2:?Usage: $0 <video_path> <output_dir> [fps] [tile]}"
SAMPLE_FPS="${3:-1}"
TILE="${4:-4x4}"

mkdir -p "$OUT_DIR"
BASE="$(basename "$VIDEO" .mp4)"

echo "=== Metadata: $BASE ==="
ffprobe -v error -select_streams v:0 \
  -show_entries stream=width,height,r_frame_rate,duration \
  -of default=noprint_wrappers=1 "$VIDEO"

OUT_IMG="$OUT_DIR/${BASE}_sheet.jpg"
ffmpeg -y -i "$VIDEO" \
  -vf "fps=${SAMPLE_FPS},scale=480:-1,tile=${TILE}" \
  -frames:v 1 -q:v 3 "$OUT_IMG" 2>/dev/null

echo "Contact sheet saved to: $OUT_IMG"
