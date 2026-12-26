#!/bin/bash
# 3D kadrlar: 4 ta parallel jarayon; to'xtasa, qayta ishga tushiring (tayyor kadrlar o'tkaziladi)
cd "$(dirname "$0")"; export MULTFILM_DIR="${MULTFILM_DIR:-$(cd ../.. && pwd)/.multfilm-work}"; mkdir -p "$MULTFILM_DIR/3d/log"
for o in 0 1; do for x in "unish 300" "meva 132" "danak 120" "dnk 250"; do set -- $x; for ((a=o;a<$2;a+=50)); do echo $1 $a $((a+50-o)); done; done; done |
 xargs -P4 -L1 sh -c 'python3 sahna3d.py $0 $1 $2 2 .75 10 1 > "$MULTFILM_DIR/3d/log/$0_$1" 2>&1 || echo "XATO $0 $1"'
echo "kadrlar: $(ls "$MULTFILM_DIR"/3d/*_0*.png | wc -l) / 802"
