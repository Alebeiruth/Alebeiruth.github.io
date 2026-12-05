# Alexandre Beiruth · Portfólio

Landing page do meu portfólio técnico em IA (LLMs multiagente, visão computacional e séries temporais), em português, inglês e espanhol.

**Site:** https://alebeiruth.github.io

## Rodar localmente

```bash
python -m http.server 8000
```

Abra http://localhost:8000.

## Estrutura

- `index.html`: esqueleto da página (coluna fixa à direita, conteúdo rolável à esquerda).
- `styles.css`: tema preto, layout e cards.
- `app.js`: renderização, troca de idioma (PT / EN / ES) e menu que acompanha a rolagem.
- `data/portfolio.js`: **todo o conteúdo** (perfil, experiência e projetos) nos três idiomas. Edite aqui para mudar textos.
- `assets/`: imagens dos projetos, já recortadas e otimizadas.
- `PORTFOLIO_SPEC.md`: especificação de design e conteúdo.

Sem dependências e sem etapa de build: é HTML, CSS e JavaScript puro, publicado pelo GitHub Pages.
