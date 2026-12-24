"""Botão "Vitrine" na tela inicial de cada jogo. Usado pelo preparar.py; pode rodar quantas vezes quiser.

Fica aqui, e não no código dos jogos, para os aplicativos das lojas (Robô, Guardião...) não levarem o botão.
Atlas GT, Missão Molhada, novos/ e mais-cinco/ têm o botão no próprio código.
"""
import re
SETA = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>'
BASE = ('#volta-vitrine{display:inline-flex;align-items:center;gap:4px;box-sizing:border-box;min-height:44px;padding:0 16px 0 9px;'
        'border-radius:999px;font-weight:700;font-size:17px;line-height:1;text-decoration:none;white-space:nowrap;flex:none;'
        '-webkit-tap-highlight-color:transparent;touch-action:manipulation}'
        '#volta-vitrine svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:2.8;stroke-linecap:round;stroke-linejoin:round}'
        '#volta-vitrine:focus-visible{outline:3px solid currentColor;outline-offset:3px}#volta-vitrine:active{transform:translateY(2px)}')
CANTO = ('#volta-vitrine{position:absolute;z-index:%s;top:calc(env(safe-area-inset-top) + 10px);left:calc(env(safe-area-inset-left) + 12px)}')
# pasta: (trecho do index.html depois do qual o botão entra, estilo próprio)
JOGOS = {
    'robo': ('<div id="menu" class="wrap">', '#volta-vitrine{align-self:flex-start;background:#fff;color:#1e2a5a;box-shadow:0 3px 0 #d99a00}'),
    'monstrinho': ('<div id="app"></div>', CANTO % 3 + '#volta-vitrine{background:#fff;color:#2b2b45;box-shadow:0 3px 0 #e2d08a}body:not(:has(#go)) #volta-vitrine{display:none}@media (max-height:480px){body:has(#go) #app{padding-top:58px}}'),
    'guardiao': ('<div id="title">', CANTO % 1 + '#volta-vitrine{background:rgba(20,12,6,.8);color:#f6e3bd;border:1px solid #a47c42;border-radius:4px}@media (max-height:640px){#title{padding-top:calc(env(safe-area-inset-top) + 58px)!important}}'),
    'organiza-cores': ('<main class="app">', '#volta-vitrine{align-self:flex-start;background:rgba(255,255,255,.14);color:#fff}'),
    'junta-fruta': ('<div class="tela" id="menu">', CANTO % 2 + '#volta-vitrine{background:#2a1636;color:#fff}#menu{padding-top:calc(var(--sa) + 62px)}'),
    'vitralia': ('<main class="cena" id="menu">', CANTO % 2 + '#volta-vitrine{background:rgba(20,8,30,.6);color:#ffdc95}#menu{padding-top:calc(var(--topo) + 58px)}'),
    'universo': ('</defs></svg>', '#volta-vitrine{display:none;position:absolute;z-index:3;top:calc(env(safe-area-inset-top) + 14px);right:max(14px,calc(50% - 256px));background:#17332e;color:#fff}'
                 'body:has(.abre,.topo) #volta-vitrine{display:inline-flex}@media (max-width:379px){#volta-vitrine{width:44px;padding:0;font-size:0;justify-content:center}}'),
    'pack-rush': ('<div id="capa" hidden></div>', CANTO % 6 + '#volta-vitrine{display:none;background:rgba(18,14,38,.85);color:#fff7e8}#volta-vitrine path{fill:none;stroke:currentColor}'
                  '#capa.abre:not([hidden])~#volta-vitrine{display:inline-flex}#capa.abre{padding-top:calc(env(safe-area-inset-top) + 60px)}'),
}


def bloco(estilo, destino='../'):
    return ('<!--volta-vitrine--><style>' + BASE + estilo + '</style><a id="volta-vitrine" href="' + destino +
            '" aria-label="Voltar para a Vitrine de jogos">' + SETA + 'Vitrine</a><!--/volta-vitrine-->')


def poe(t, marca, estilo, destino='../'):
    t = re.sub(r'<!--volta-vitrine-->.*?<!--/volta-vitrine-->', '', t, flags=re.S)
    assert t.count(marca) == 1, (marca, t.count(marca))
    return t.replace(marca, marca + bloco(estilo, destino))


def aplica(raiz):
    for pasta, (marca, estilo) in JOGOS.items():
        f = raiz / pasta / 'index.html'
        f.write_text(poe(f.read_text('utf-8'), marca, estilo), 'utf-8')
