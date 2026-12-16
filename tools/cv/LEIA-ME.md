# Currículo

- `cv-pt.html` e `cv-en.html`: o currículo (edite o texto aqui).
- Para gerar os PDFs que o site usa (precisa de Node e Playwright):

```bash
node tools/cv/gerar-pdf.js "$PWD/tools/cv/cv-pt.html" "$PWD/assets/cv/Lais-Pedrosa-CV.pdf" /tmp/cv-pt.png
node tools/cv/gerar-pdf.js "$PWD/tools/cv/cv-en.html" "$PWD/assets/cv/Lais-Pedrosa-CV-EN.pdf" /tmp/cv-en.png
```

Estas versões não têm telefone de propósito: o PDF do site é público.
A versão com telefone, para candidaturas, fica só com você.
