#!/bin/bash
# publica.sh versao "mensagem"
set -e; V=$1; cd /home/user/organiza-cores-web; git pull -q --ff-only origin netlify
cp /home/user/rota/dist/index.html site/atlas-gt/index.html; cp /home/user/rota/midia/*.mp4 site/atlas-gt/; sed -i "s/atlas-gt-v[0-9]*/atlas-gt-v$V/" site/atlas-gt/sw.js
D=ferramentas/rota-brasil; rm -rf $D/src; mkdir -p $D; cp -r /home/user/rota/src $D/; cp -r /home/user/rota/modelos $D/; rm -f $D/modelos/*.geojson; cp /home/user/rota/{*.cjs,*.mjs,*.sh,*.py,package.json} $D/ 
P=/mnt/project-files/rota-brasil/; cp site/atlas-gt/index.html ${P}rota-brasil.html; mkdir -p ${P}codigo; rm -rf ${P}codigo/src; cp -r $D/. ${P}codigo/
git add -A site ferramentas; git commit -q -m "$2" -m "Co-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_01WSKRN9DjTxXUJVP3cwGicV"; git push -q origin netlify
rm -rf /tmp/pub; mkdir -p /tmp/pub; git archive HEAD netlify netlify.toml package.json package-lock.json site | tar -x -C /tmp/pub; (cd /tmp/pub && node netlify/confere.mjs); git log --oneline -1; git status --short | head
