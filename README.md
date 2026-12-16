# Lais Pedrosa · portfólio

Site pessoal em HTML, CSS e JavaScript puros. Não precisa de build.

## Rodar localmente

Abra `index.html` no navegador, ou sirva a pasta:

```bash
python3 -m http.server 8000
# acesse http://localhost:8000
```

## Onde editar

| O quê | Arquivo |
|---|---|
| Nome, links de contato e redes | `index.html` (procure por "Lais Pedrosa" e "pedrosxlala@gmail.com") |
| Textos em PT e EN | `js/i18n.js` |
| Projetos | `js/projects.js` |
| Cores e fontes | variáveis no topo de `css/style.css` |
| Foto e capas dos projetos | `assets/img/` |
| Textura de fundo (curvas de nível) | rode `python3 tools/topografia.py` |

## Publicar no GitHub Pages

No GitHub: **Settings → Pages → Branch: `main` / (root) → Save**.

## Domínio próprio (laispedrosa.com)

O arquivo `CNAME` diz ao GitHub Pages que o site responde em `laispedrosa.com`.
No DNS da Hostinger:

| Tipo | Nome | Conteúdo |
|---|---|---|
| A | @ | 185.199.108.153 |
| A | @ | 185.199.109.153 |
| A | @ | 185.199.110.153 |
| A | @ | 185.199.111.153 |
| CNAME | www | pedrosxlala-bit.github.io |

Depois, em **Settings → Pages → Custom domain**, use `laispedrosa.com` e marque **Enforce HTTPS**.
