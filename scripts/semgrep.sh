#!/usr/bin/env sh
# Run semgrep with rules from github.com/semgrep/semgrep-rules, pinned to one commit and cached outside the repo.
# Usage: sh scripts/semgrep.sh [files...]   (no files = scan the whole repo)
set -eu

REV=bcee624f7732fd29d7fea9a3256a4aa9d3a9bbe3 # 2026-12-14
DIR="${XDG_CACHE_HOME:-$HOME/.cache}/semgrep-rules/$REV"

if [ ! -d "$DIR" ]; then
  rm -rf "$DIR.tmp"
  git init -q "$DIR.tmp"
  git -C "$DIR.tmp" fetch -q --depth 1 https://github.com/semgrep/semgrep-rules.git "$REV"
  git -C "$DIR.tmp" checkout -q FETCH_HEAD
  mv "$DIR.tmp" "$DIR"
fi

# Only folders that match this stack, to keep the hook near 4s. Left out: framework rules (express, angular, ...),
# generic/secrets (gitleaks covers it) and json/ (its npm rule flags every ^range, which pnpm-lock.yaml pins).
exec semgrep scan --metrics off --error --quiet \
  --config "$DIR/javascript/lang" \
  --config "$DIR/javascript/browser" \
  --config "$DIR/typescript/lang" \
  --config "$DIR/html" \
  --config "$DIR/yaml/github-actions" \
  --config "$DIR/package_managers" \
  "$@"
