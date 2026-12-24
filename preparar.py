#!/usr/bin/env python3
"""Prepara os jogos para o endereço do Netlify. Pode rodar quantas vezes quiser.

Uso: copie a versão web nova de um jogo para site/<pasta>/ e rode: python3 preparar.py
Depois publique a pasta site/ (ver README.md).
"""
import re, pathlib
SITE = 'https://vitrine-de-jogos.netlify.app'
RAIZ = pathlib.Path(__file__).parent / 'site'
JOGOS = {'organiza-cores': 'organiza-cores-web-v1', 'robo': 'robo.v1', 'monstrinho': 'moni-v1',
         'junta-fruta': 'junta_fruta_v1', 'guardiao': 'guardiao_tempo_3d_v1'}
CACHES = {'organiza-cores': 'organiza-cores-', 'robo': 'robo-programador-', 'monstrinho': 'monstrinho-emocoes-',
          'junta-fruta': 'junta-fruta-', 'guardiao': 'guardiao-tempo-'}
# Recebe o progresso que o endereço antigo (github.io) manda no link.
RECEBE = '''<script id="recebe-progresso">(function(){var K="%s",m=/[#&]progresso=([^&]+)/.exec(location.hash);if(!m)return;
try{var v=decodeURIComponent(escape(atob(decodeURIComponent(m[1]))));JSON.parse(v);var a=localStorage.getItem(K),M="mudanca:"+K,doAntigo=/^https:\\/\\/raios1000\\.github\\.io(\\/|$)/.test(document.referrer);
if(localStorage.getItem(M)!==v&&a!==v){if((a===null&&doAntigo)||confirm("Trazer para c\\u00e1 o progresso do endere\\u00e7o antigo? Ele substitui o que houver aqui."))localStorage.setItem(K,v);localStorage.setItem(M,v)}}catch(e){}
var h=location.hash.replace(/[#&]progresso=[^&]+/,"").replace(/^&/,"#");history.replaceState(null,"",location.pathname+location.search+h)})()</script>'''
for pasta, chave in JOGOS.items():
    p = RAIZ / pasta
    f = p / 'index.html'; t = f.read_text('utf-8')
    t = re.sub(r'<script id="recebe-progresso">.*?</script>\n?', '', t, flags=re.S)
    t, n = re.subn(r'(<meta charset="utf-8">\n?)', lambda m: m[1] + RECEBE % chave + '\n', t, count=1)
    assert n == 1, pasta
    f.write_text(t, 'utf-8')
    # cada jogo só apaga o cache antigo dele (antes um apagava o dos outros)
    s = p / 'sw.js'; t = s.read_text('utf-8')
    t = t.replace('keys.filter((k) => k !== CACHE)', "keys.filter((k) => k.startsWith('%s') && k !== CACHE)" % CACHES[pasta])
    assert "startsWith('%s')" % CACHES[pasta] in t, pasta
    s.write_text(t, 'utf-8')
    for g in p.rglob('*'):
        if g.suffix in ('.html', '.js', '.webmanifest'):
            t = g.read_text('utf-8')
            t2 = t.replace('https://raios1000.github.io/organiza-cores-web/', SITE + '/').replace(
                'raios1000.github.io/organiza-cores-web/', SITE[8:] + '/').replace(
                'fica no GitHub Pages, que pode registrar o endereço de internet de quem visita a página, segundo as regras do próprio GitHub',
                'fica no Netlify, que pode registrar o endereço de internet de quem visita a página, segundo as regras do próprio Netlify')
            if t2 != t: g.write_text(t2, 'utf-8')
import vitrine_botao
vitrine_botao.aplica(RAIZ)
sobra = [str(g) for g in RAIZ.rglob('*') if g.suffix in ('.html', '.js') and 'organiza-cores-web/' in g.read_text('utf-8')]
print('pronto; ainda citam o endereço antigo:', sobra)
