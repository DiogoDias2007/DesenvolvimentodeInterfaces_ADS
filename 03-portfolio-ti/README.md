# Unidade 7 — Um portfólio de TI, duas implementações

Desenvolvimento de Interface · ADS · Profa. Kadidja Valéria

Mesmo perfil fictício (Ana Souza) e os mesmos projetos em duas versões. Nas duas é possível buscar por palavra-chave, escolher uma categoria (Web, Dados ou Automação), conferir a contagem e limpar os filtros.

## Abrir

| Versão | Online | Observação |
|---|---|---|
| Bootstrap + Vue | [Portfolio_TI_Bootstrap_Vue.html](https://diogodias2007.github.io/DesenvolvimentodeInterfaces_ADS/03-portfolio-ti/Portfolio_TI_Bootstrap_Vue.html) | Precisa de internet (Bootstrap e Vue vêm de CDN) |
| HTML5 + CSS + JavaScript | [Portfolio_TI_HTML_CSS_JS.html](https://diogodias2007.github.io/DesenvolvimentodeInterfaces_ADS/03-portfolio-ti/Portfolio_TI_HTML_CSS_JS.html) | Funciona offline |

Página inicial da unidade: https://diogodias2007.github.io/DesenvolvimentodeInterfaces_ADS/03-portfolio-ti/

## Estrutura

```
03-portfolio-ti/
├── index.html                       → página inicial com links para as duas versões
├── Portfolio_TI_Bootstrap_Vue.html  → grade do Bootstrap + Vue (v-model, computed, v-for)
├── Portfolio_TI_HTML_CSS_JS.html    → CSS Grid + @media + addEventListener / hidden
├── registro-de-testes.md            → tabela de testes com as capturas
├── evidencias/
│   ├── bootstrap-vue/               → 10 capturas da versão Bootstrap + Vue
│   └── html-css-js/                 → 10 capturas da versão nativa
└── README.md                        → respostas da atividade
```

## Sumário

1. [Responsabilidades](#1-responsabilidades)
2. [Da largura da tela à grade](#2-da-largura-da-tela-à-grade)
3. [Prática em dupla](#3-prática-em-dupla)
4. [Desafio — Monitor de disponibilidade](#4-desafio--monitor-de-disponibilidade)
5. [Fechamento individual](#5-fechamento-individual)

## 1. Responsabilidades

| Responsabilidade | Bootstrap + Vue | Tecnologias nativas |
|---|---|---|
| Estrutura | HTML define título, campos e área de projetos. | HTML define os mesmos elementos e contém os cartões. |
| Layout | Grade do Bootstrap (`row row-cols-1 row-cols-md-2 row-cols-lg-3 g-3`). CSS próprio define cores. | CSS Grid (`.grid`) e `@media` organizam os cartões. |
| Interação | Vue sincroniza os campos com os dados (`v-model`) e recalcula a lista (`computed`). | JavaScript escuta `input`/`change` e altera `hidden` e `textContent` no DOM. |

**Experimente:** `evasao` sem acento → **Painel de evasão**. Com a categoria **Web** → o painel some, pois é da categoria **Dados**. ✅ nas duas.

## 2. Da largura da tela à grade

| Largura | Bootstrap + Vue | HTML/CSS/JS |
|---|---|---|
| 360 px | 1 coluna | 1 coluna |
| 800 px | 2 colunas | 2 colunas |
| 1.024 px | 3 colunas | 3 colunas |

<img src="evidencias/bootstrap-vue/01-inicial-1024.png" width="420"> <img src="evidencias/html-css-js/03-inicial-360.png" width="160">

## 3. Prática em dupla

| Ação | Resultado esperado | Observado (Bootstrap + Vue) | Observado (HTML/CSS/JS) |
|---|---|---|---|
| Abrir a página | 6 projetos | 6 antes do desafio; **7** depois | 6 antes do desafio; **7** depois |
| Buscar `Python` | 4 projetos | 4 | 4 |
| Buscar `evasao` e selecionar Dados | 1 projeto, Painel de evasão | 1 — Painel de evasão | 1 — Painel de evasão |
| Buscar `Python` e selecionar Web | Nenhum projeto | Nenhum projeto | Nenhum projeto |
| Clicar em Limpar filtros | Busca vazia, Todas, 6 projetos | Busca vazia, Todas, 7 projetos | Busca vazia, Todas, 7 projetos |

**Diferença:** só a contagem total (7 em vez de 6), porque o desafio acrescentou o **Monitor de disponibilidade**. Ele usa JavaScript, não Python, então a busca por Python continua com 4. As duas versões dão os mesmos resultados porque aplicam a mesma regra: normalizam acentos e maiúsculas, buscam em título, categoria, descrição e tecnologias e exigem busca **e** categoria.

Todas as capturas: [registro-de-testes.md](registro-de-testes.md).

## 4. Desafio — Monitor de disponibilidade

- **Vue:** novo objeto na lista `projetos` com `id: 7` (único), `categoria: 'Automação'` e `tecnologias: ['JavaScript']`.
- **Nativo:** cartão `<article>` duplicado, com título, descrição, tecnologia e `data-categoria="Automação"` atualizados.

**Verificação:** a página mostra **7 projetos**. Buscando `disponibilidade` com **Automação**, aparece só o novo cartão. ✅ nas duas.

<img src="evidencias/bootstrap-vue/10-desafio-disponibilidade.png" width="420">

## 5. Fechamento individual

**1. Qual trecho organiza três cartões por linha em telas largas?**
- **Bootstrap + Vue:** a classe `row-cols-lg-3` no contêiner `<div id="lista" class="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-3">`. A partir de 992 px (`lg`), cada linha tem 3 colunas.
- **Nativo:** a regra abaixo, que a partir de 992 px divide a grade em 3 colunas iguais:
  ```css
  @media (min-width: 992px) {
    .grid { grid-template-columns: repeat(3, minmax(0, 1fr)); }
  }
  ```

**2. Se o usuário mudar de categoria, o que provoca a atualização em cada versão?**
- **Bootstrap + Vue:** o `v-model="categoria"` altera o **estado** (`categoria` em `data`). Como a propriedade computada `projetosVisiveis` depende desse estado, o Vue a recalcula e o `v-for` redesenha só os cartões filtrados. Não escrevemos código que mexe no DOM: o Vue faz isso.
- **Nativo:** o **evento** `change` do `<select>` chama `atualizarProjetos()`, registrada com `addEventListener`. A função percorre os cartões que já estão no **DOM**, alterna `card.hidden` e muda a contagem com `textContent`. Nós mesmos alteramos o DOM.
