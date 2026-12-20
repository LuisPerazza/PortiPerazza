# Luis Perazza — Portfólio

Site pessoal em português e inglês: https://luisperazza.github.io/PortiPerazza/

Técnico em Eletrônica e Eletrotécnica & Desenvolvedor de Sistemas. O site mostra quem eu sou, os projetos (Ripfire Studio, DTF Auto, JP Cursos e Visar), as redes sociais e o currículo para baixar.

## O que tem

- Idioma PT/EN e tema claro/escuro, na barra do topo (a escolha fica salva no navegador)
- Cards de projetos com status (Pronto / Em construção) e linguagens usadas
- Animação leve ao rolar a página
- Botão para baixar o currículo, no idioma escolhido

## Tecnologias

HTML, CSS e JavaScript puros, sem frameworks. Publicado no GitHub Pages.

## Estrutura

```
index.html        página
css/style.css     visual (temas claro e escuro)
js/i18n.js        textos em português e inglês, idioma e tema
js/efeitos.js     animação ao rolar e botão "voltar ao topo"
js/scripts.js     animação de entrada
docs/             currículo em PDF (PT e EN)
Fotos/            foto de perfil, ícones e logos dos projetos
```

## Como editar

- **Textos:** `js/i18n.js` (cada frase tem uma versão PT e uma EN)
- **Projetos:** os cards ficam em `index.html`, na seção "Projetos"
- **Currículo:** troque os PDFs em `docs/` mantendo os mesmos nomes
- Depois de mudar CSS ou JS, atualize o número `?v=` no `index.html` para o navegador carregar a versão nova
