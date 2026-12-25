#!/bin/sh
# Publish to Cloudflare:  sh tools/deploy.sh beta | live | server | bot (the Discord bot)
# Needs the Cloudflare API key saved as a network secret for api.cloudflare.com (the proxy adds it).
set -e
cd "$(dirname "$0")/.."
export CLOUDFLARE_API_TOKEN=proxy-injected CLOUDFLARE_ACCOUNT_ID=ecd52bec54ee888a4710c53c9aa697dd
case "$1" in
  live|beta) python3 tools/release.py stamp && python3 tools/check_handlers.py "$([ "$1" = beta ] && echo beta || echo .)" && node tools/check_files.js "$([ "$1" = beta ] && echo beta || echo .)" && python3 tools/build_site.py "$1" && cd "site/$1" && npx -y wrangler@4 deploy ;;
  server) cd server && npx -y wrangler@4 deploy ;;
  bot) cd discord-bot && npx -y wrangler@4 deploy ;;
  *) echo "usage: sh tools/deploy.sh beta|live|server|bot"; exit 1 ;;
esac
