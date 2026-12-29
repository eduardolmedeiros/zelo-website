#!/bin/bash
set -euo pipefail
cd "$(dirname "$0")"
repo=eduardolmedeiros/zelo-website
domain=zelo.emedeiros.me
url=https://github.com/$repo.git
gh api user --jq .login | grep -Fx eduardolmedeiros
if [ ! -d .git ]; then git init -b main; fi
if ! git remote get-url origin >/dev/null 2>&1; then git remote add origin "$url"; fi
test "$(git remote get-url origin)" = "$url"
test "$(git symbolic-ref --short HEAD)" = main
git add .gitignore .nojekyll CNAME README.md publicar.sh index.html style.css about/index.html support/index.html privacy/index.html license/index.html theme.js locales.js i18n.js assets/{zelo.svg,apple-touch-icon.png} assets/screens/*.jpg
if ! git diff --cached --quiet; then git commit -m 'Prepare Zelo website for GitHub Pages'; fi
if ! gh repo view "$repo" --json name >/dev/null 2>&1; then
  gh repo create "$repo" --public --description 'Website for Zelo: Pet Care & Reminders' --homepage "https://$domain"
fi
git -c credential.helper= -c 'credential.helper=!gh auth git-credential' push -u origin main
pages="repos/$repo/pages"
if ! gh api "$pages" >/dev/null 2>&1; then
  gh api -X POST "$pages" -f 'source[branch]=main' -f 'source[path]=/' >/dev/null
fi
if [ "$(gh api "$pages" --jq .cname)" != "$domain" ]; then
  gh api -X PUT "$pages" -f "cname=$domain" -f 'source[branch]=main' -f 'source[path]=/'
fi
gh api "$pages" --jq '{html_url,status,cname,source}'
echo "https://github.com/$repo/settings/pages"
for attempt in {1..20}; do
  if curl -fsSL --max-time 8 "https://$domain/" 2>/dev/null | grep -q 'Zelo: Pet Care'; then
    gh api -X PUT "$pages" -F https_enforced=true
    echo "https://$domain/"
    exit 0
  fi
  sleep 10
done
echo 'DNS ou certificado ainda pendente. Confira Settings > Pages e ative Enforce HTTPS quando disponível.'
