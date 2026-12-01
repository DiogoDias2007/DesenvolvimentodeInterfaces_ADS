# Unidade 7 — Um portfólio de TI, duas implementações

Desenvolvimento de Interface · ADS · Profa. Kadidja Valéria

**Abrir:**
- Bootstrap + Vue: https://diogodias2007.github.io/DesenvolvimentodeInterfaces_ADS/03-portfolio-ti/Portfolio_TI_Bootstrap_Vue.html (precisa de internet: Bootstrap e Vue vêm de CDN)
- HTML5 + CSS + JavaScript: https://diogodias2007.github.io/DesenvolvimentodeInterfaces_ADS/03-portfolio-ti/Portfolio_TI_HTML_CSS_JS.html (funciona offline)

```
03-portfolio-ti/
├── Portfolio_TI_Bootstrap_Vue.html  → grade do Bootstrap + Vue (v-model, computed, v-for)
├── Portfolio_TI_HTML_CSS_JS.html    → CSS Grid + @media + addEventListener / hidden
├── prints/                          → capturas das duas versões em cada teste
└── README.md                        → testes, desafio e fechamento
```

Mesmo perfil fictício (Ana Souza) e mesmos projetos nas duas versões. Categorias: Web, Dados e Automação.

## 1. Responsabilidades

| Responsabilidade | Bootstrap + Vue | Tecnologias nativas |
|---|---|---|
| Estrutura | HTML define título, campos e área de projetos. | HTML define os mesmos elementos e contém os cartões. |
| Layout | Grade do Bootstrap (`row row-cols-1 row-cols-md-2 row-cols-lg-3 g-3`). CSS próprio define cores. | CSS Grid (`.grid`) e `@media` organizam os cartões. |
| Interação | Vue sincroniza os campos com os dados (`v-model`) e recalcula a lista (`computed`). | JavaScript escuta `input`/`change` e altera `hidden` e `textContent` no DOM. |

Teste "evasao" sem acento → **Painel de evasão**. Com categoria **Web** → o painel some (ele é **Dados**). ✅ nas duas.

## 2. Da largura da tela à grade

| Largura | Bootstrap + Vue | HTML/CSS/JS |
|---|---|---|
| 360 px | 1 coluna | 1 coluna |
| 800 px | 2 colunas | 2 colunas |
| 1.024 px | 3 colunas | 3 colunas |

## 3. Prática em dupla

| Ação | Resultado esperado | Observado (Bootstrap + Vue) | Observado (HTML/CSS/JS) |
|---|---|---|---|
| Abrir a página | 6 projetos | 6 antes do desafio; **7** depois | 6 antes do desafio; **7** depois |
| Buscar `Python` | 4 projetos | 4 | 4 |
| Buscar `evasao` + Dados | 1 projeto, Painel de evasão | 1 — Painel de evasão | 1 — Painel de evasão |
| Buscar `Python` + Web | Nenhum projeto | Nenhum projeto | Nenhum projeto |
| Limpar filtros | Busca vazia, Todas, 6 projetos | Busca vazia, Todas, 7 projetos | Busca vazia, Todas, 7 projetos |

**Diferença:** só a contagem total (7 em vez de 6), porque o desafio acrescentou o **Monitor de disponibilidade**. Ele usa JavaScript, não Python, então a busca por Python continua com 4. As duas versões deram os mesmos resultados porque aplicam a mesma regra: normalizam acentos e maiúsculas, buscam em título, categoria, descrição e tecnologias e exigem busca **e** categoria.

## 4. Desafio — Monitor de disponibilidade

- **Vue:** novo objeto na lista `projetos` com `id: 7` (único), `categoria: 'Automação'` e `tecnologias: ['JavaScript']`.
- **Nativo:** cartão `<article>` duplicado, com título, descrição, tecnologia e `data-categoria="Automação"` atualizados.

Verificação: a página mostra **7 projetos**. Buscando `disponibilidade` com **Automação**, aparece só o novo cartão. ✅ nas duas.

## 5. Fechamento individual

**1. Qual trecho organiza três cartões por linha em telas largas?**
- **Bootstrap + Vue:** a classe `row-cols-lg-3` no contêiner `<div id="lista" class="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-3">`. A partir de 992 px (`lg`), cada linha tem 3 colunas.
- **Nativo:** a regra
  ```css
  @media (min-width: 992px) {
    .grid { grid-template-columns: repeat(3, minmax(0, 1fr)); }
  }
  ```
  que, a partir de 992 px, divide a grade em 3 colunas iguais.

**2. Se o usuário mudar de categoria, o que provoca a atualização em cada versão?**
- **Bootstrap + Vue:** o `v-model="categoria"` altera o **estado** (`categoria` em `data`). Como a propriedade computada `projetosVisiveis` depende desse estado, o Vue a recalcula, e o `v-for` redesenha só os cartões filtrados. Não escrevemos código que mexe no DOM: o Vue faz isso.
- **Nativo:** o **evento** `change` do `<select>` chama `atualizarProjetos()` (registrada com `addEventListener`). A função percorre os cartões que já estão no **DOM**, alterna `card.hidden` e muda a contagem com `textContent`. Nós mesmos alteramos o DOM.

## 6. Prints

| Teste | Bootstrap + Vue | HTML/CSS/JS |
|---|---|---|
| Página aberta a 1.024 px — 3 colunas, 7 projetos | <img src="prints/vue-01-inicial-1024.png" width="320"> | <img src="prints/nativo-01-inicial-1024.png" width="320"> |
| 800 px — 2 colunas | <img src="prints/vue-02-inicial-800.png" width="320"> | <img src="prints/nativo-02-inicial-800.png" width="320"> |
| 360 px — 1 coluna | <img src="prints/vue-03-inicial-360.png" width="320"> | <img src="prints/nativo-03-inicial-360.png" width="320"> |
| Buscar Python — 4 projetos | <img src="prints/vue-04-busca-python.png" width="320"> | <img src="prints/nativo-04-busca-python.png" width="320"> |
| evasao + Dados — Painel de evasão | <img src="prints/vue-05-evasao-dados.png" width="320"> | <img src="prints/nativo-05-evasao-dados.png" width="320"> |
| evasao + Web — nenhum projeto | <img src="prints/vue-06-evasao-web.png" width="320"> | <img src="prints/nativo-06-evasao-web.png" width="320"> |
| Python + Web — nenhum projeto | <img src="prints/vue-07-python-web.png" width="320"> | <img src="prints/nativo-07-python-web.png" width="320"> |
| Desafio: disponibilidade + Automação — só o novo cartão | <img src="prints/vue-08-desafio-disponibilidade.png" width="320"> | <img src="prints/nativo-08-desafio-disponibilidade.png" width="320"> |

> Observação: os arquivos HTML originais da professora não estavam disponíveis, então as duas páginas foram recriadas seguindo exatamente o roteiro (mesmos trechos de código, mesmas larguras e mesmos resultados esperados).
