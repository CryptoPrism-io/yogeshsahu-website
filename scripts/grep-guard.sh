#!/bin/sh
# Fails if a Turing internal or client name appears in src/ or public/
# beyond the pre-existing baseline (third-party investor data, tech logo map).
cd "$(dirname "$0")/.." || exit 1
now=$({ grep -rinwE 'EKW|SVC|Harbor|obi-rl-gym|CEOBench|Shannon|Data OS|Andrew|Ajay|Khiem|Shyam|GLM|rewardkit' src public; grep -rnwE 'Perplexity|Anthropic|Meta AI|DeepMind|OpenAI' src public; } | sort)
new=$(printf '%s\n' "$now" | comm -23 - scripts/grep-guard.baseline | grep -v '^$')
[ -z "$new" ] && echo "grep-guard: clean (no new hits)" && exit 0
echo "grep-guard: NEW hits"; echo "$new"; exit 1
