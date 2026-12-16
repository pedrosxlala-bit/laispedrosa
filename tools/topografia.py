"""Gera a textura de curvas de nível do fundo.

Saídas: assets/img/topografia.svg (vetor) e assets/img/topografia.webp
(imagem em 2x, a que o site usa: rola bem mais leve que o SVG).

O padrão é "seamless": as bordas se encaixam, então ele pode se repetir
infinitamente. Para outro desenho, mude os números da função `campo`.

Uso:  python3 tools/topografia.py
"""
import math
from pathlib import Path

TAMANHO = 640          # lado do bloco que se repete (px)
RESOLUCAO = 128        # mais alto = curvas mais suaves (e arquivo maior)
NIVEIS = 13            # quantidade de curvas
COR = "#7B1E5A"        # ameixa
OPACIDADE = ".09"
SAIDA = Path(__file__).resolve().parent.parent / "assets" / "img" / "topografia.svg"
SAIDA_WEBP = SAIDA.with_suffix(".webp")
ESCALA = 2            # webp em 2x para telas de alta resolução


def campo(x, y):
    # soma de senos com frequências inteiras -> o padrão fecha nas bordas
    u, v = 2 * math.pi * x / TAMANHO, 2 * math.pi * y / TAMANHO
    return (math.sin(u + 1.3 * math.cos(v))
            + 0.8 * math.sin(2 * v + 0.7 * math.sin(u) + 1.1)
            + 0.5 * math.sin(3 * u - 2 * v + 0.4)
            + 0.35 * math.cos(u + 3 * v + 2.0))


def main():
    n, passo = RESOLUCAO, TAMANHO / RESOLUCAO
    g = [[campo(i * passo, j * passo) for i in range(n + 1)] for j in range(n + 1)]
    lo, hi = min(map(min, g)), max(map(max, g))
    niveis = [lo + (hi - lo) * k / (NIVEIS + 1) for k in range(1, NIVEIS + 1)]

    segmentos = []
    for nivel in niveis:  # marching squares
        for j in range(n):
            for i in range(n):
                cantos = [(i, j), (i + 1, j), (i + 1, j + 1), (i, j + 1)]
                vals = [g[j][i], g[j][i + 1], g[j + 1][i + 1], g[j + 1][i]]
                pts = []
                for a in range(4):
                    b = (a + 1) % 4
                    if (vals[a] < nivel) != (vals[b] < nivel):
                        t = (nivel - vals[a]) / (vals[b] - vals[a])
                        (x1, y1), (x2, y2) = cantos[a], cantos[b]
                        pts.append(((x1 + (x2 - x1) * t) * passo, (y1 + (y2 - y1) * t) * passo))
                if len(pts) == 2:
                    segmentos.append(pts)
                elif len(pts) == 4:
                    segmentos += [pts[:2], pts[2:]]

    d = "".join(f"M{a[0]:.1f} {a[1]:.1f}L{b[0]:.1f} {b[1]:.1f}" for a, b in segmentos)
    SAIDA.write_text(
        f'<svg xmlns="http://www.w3.org/2000/svg" width="{TAMANHO}" height="{TAMANHO}" '
        f'viewBox="0 0 {TAMANHO} {TAMANHO}"><path d="{d}" fill="none" stroke="{COR}" '
        f'stroke-opacity="{OPACIDADE}" stroke-width="1" stroke-linecap="round"/></svg>'
    )
    print(f"ok: {SAIDA} ({SAIDA.stat().st_size // 1024} KB)")
    salvar_webp(segmentos)


def salvar_webp(segmentos):
    """Desenha as linhas com antisserrilhado (desenha 4x maior e reduz)."""
    from PIL import Image, ImageDraw   # pip install pillow
    ss = 4
    lado = TAMANHO * ESCALA * ss
    img = Image.new("L", (lado, lado), 0)
    d = ImageDraw.Draw(img)
    k = ESCALA * ss
    for (x1, y1), (x2, y2) in segmentos:
        d.line([(x1 * k, y1 * k), (x2 * k, y2 * k)], fill=255, width=ESCALA * ss)
    alfa = img.resize((TAMANHO * ESCALA,) * 2, Image.LANCZOS).point(lambda v: int(v * float(OPACIDADE)))
    cor = tuple(int(COR[i:i + 2], 16) for i in (1, 3, 5))
    out = Image.new("RGBA", alfa.size, cor + (0,))
    out.putalpha(alfa)
    out.save(SAIDA_WEBP, "WEBP", lossless=True, method=6)
    print(f"ok: {SAIDA_WEBP} ({SAIDA_WEBP.stat().st_size // 1024} KB)")


if __name__ == "__main__":
    main()
