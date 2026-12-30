#!/usr/bin/env python3
"""Genera el sello "Encuéntranos en Vallarta Mágico" que los negocios ponen en su web (/para-negocios#sello).
El texto va en trazos, para que no dependa de las letras de la página donde se pegue.

Requiere: pip install fonttools uharfbuzz brotli
Uso, desde la raíz del repo: python3 scripts/marca/gen_sello.py
Salen en web/public/sello: sello-claro.svg y sello-oscuro.svg. Las letras de esa carpeta (licencia OFL) también las usa /widget.
"""
import io
import os

import uharfbuzz as hb
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont

OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../web/public/sello')
H = 64


class Letra:
    def __init__(self, archivo, peso=None):
        tt = TTFont(os.path.join(OUT, archivo))
        if peso:
            tt = instantiateVariableFont(tt, {'wght': peso})
        tt.flavor = None
        datos = io.BytesIO()
        tt.save(datos)
        self.trazos, self.upem, self.orden = tt.getGlyphSet(), tt['head'].unitsPerEm, tt.getGlyphOrder()
        self.hb = hb.Font(hb.Face(datos.getvalue()))

    def texto(self, s, cuerpo, x0, y0, aire=0):
        """El texto en trazos con la línea base en (x0, y0). Regresa (path, ancho)."""
        buf = hb.Buffer()
        buf.add_str(s)
        buf.guess_segment_properties()
        hb.shape(self.hb, buf, {'kern': True, 'liga': False})
        k, x = cuerpo / self.upem, 0
        pen = SVGPathPen(self.trazos, ntos=lambda v: ('%.2f' % v).rstrip('0').rstrip('.'))
        for info, pos in zip(buf.glyph_infos, buf.glyph_positions):
            self.trazos[self.orden[info.codepoint]].draw(TransformPen(pen, (k, 0, 0, -k, x0 + (x + pos.x_offset) * k, y0)))
            x += pos.x_advance + aire / k
        return pen.getCommands(), x * k - aire


def sello(tono):
    oscuro = tono == 'oscuro'
    fondo, tinta, chica = ('#0e1a2b', '#ffffff', '#c9d0da') if oscuro else ('#f6f4ef', '#0e1a2b', '#4a5363')
    x = 66
    a, wa = Letra('figtree.woff2', 500).texto('Encuéntranos en', 13, x, 25)
    b, wb = Letra('bricolage.woff2', 800).texto('Vallarta', 23, x, 48)
    c, wc = Letra('bricolage.woff2', 800).texto('Mágico', 23, x + wb + 6, 48)
    ancho = round(x + max(wa, wb + 6 + wc) + 24)
    disco = 'fill="#ffffff" fill-opacity=".12"' if oscuro else 'fill="#0e1a2b"'
    # El mismo dibujo que web/components/Logo.tsx. En claro el mar tapa medio sol; en oscuro lo tapa un recorte.
    mar = '' if oscuro else '<rect x="6" y="21" width="28" height="13" fill="#0e1a2b"/>'
    sol = '<path d="M12 21a8 8 0 0 1 16 0z" fill="#f2941a"/>' if oscuro else '<circle cx="20" cy="21" r="8" fill="#f2941a"/>'
    # Sobre el fondo claro el naranja de la marca no se lee bien en letra: va el tono más oscuro.
    naranja = '#f2941a' if oscuro else '#b86500'
    return (
        f'<svg xmlns="http://www.w3.org/2000/svg" width="{ancho}" height="{H}" viewBox="0 0 {ancho} {H}" role="img" aria-label="Encuéntranos en Vallarta Mágico">'
        f'<rect width="{ancho}" height="{H}" rx="16" fill="{fondo}"/>'
        f'<svg x="14" y="11" width="42" height="42" viewBox="0 0 40 40"><circle cx="20" cy="20" r="19" {disco}/>{sol}{mar}'
        '<g fill="none" stroke="#f6f4ef" stroke-width="2.2" stroke-linecap="round"><path d="M7 25c3.2-2 6.4-2 9.6 0s6.4 2 9.6 0 4.8-1.4 6.8-.6"/>'
        '<path d="M10 30c2.6-1.4 5.2-1.4 7.8 0s5.2 1.4 7.8 0 3.4-1 4.4-.5" opacity=".6"/></g></svg>'
        f'<path fill="{chica}" d="{a}"/><path fill="{tinta}" d="{b}"/><path fill="{naranja}" d="{c}"/></svg>\n'
    )

for tono in ('claro', 'oscuro'):
    with open(os.path.join(OUT, f'sello-{tono}.svg'), 'w') as f:
        f.write(sello(tono))
    print(f'sello-{tono}.svg', len(sello(tono)), 'bytes')
