# Registro de testes — Portfólio de TI

Testes executados nas duas versões com o desafio já incluído (7 projetos). Capturas em [`evidencias/`](evidencias/).

## Resumo

| # | Ação | Esperado | Bootstrap + Vue | HTML/CSS/JS |
|---|---|---|---|---|
| 1 | Abrir a página | 6 projetos (7 com o desafio) | ✅ 7 projetos | ✅ 7 projetos |
| 2 | Buscar `Python` | 4 projetos | ✅ 4 | ✅ 4 |
| 3 | Buscar `evasao` (sem acento) | Painel de evasão | ✅ 1 — Painel de evasão | ✅ 1 — Painel de evasão |
| 4 | Buscar `evasao` + Dados | 1 projeto, Painel de evasão | ✅ 1 — Painel de evasão | ✅ 1 — Painel de evasão |
| 5 | Buscar `evasao` + Web | O painel desaparece | ✅ Nenhum projeto | ✅ Nenhum projeto |
| 6 | Buscar `Python` + Web | Nenhum projeto | ✅ Nenhum projeto | ✅ Nenhum projeto |
| 7 | Limpar filtros | Busca vazia, Todas, todos os projetos | ✅ Busca vazia, Todas, 7 | ✅ Busca vazia, Todas, 7 |
| 8 | Desafio: `disponibilidade` + Automação | Só o novo cartão | ✅ Monitor de disponibilidade | ✅ Monitor de disponibilidade |
| 9 | Largura 360 / 800 / 1.024 px | 1 / 2 / 3 colunas | ✅ 1 / 2 / 3 | ✅ 1 / 2 / 3 |

**Única diferença em relação ao roteiro:** o total é 7, e não 6, porque o desafio acrescentou o **Monitor de disponibilidade**. Ele usa JavaScript, então a busca por Python continua com 4.

## Evidências

### Grade responsiva

| Largura | Bootstrap + Vue | HTML/CSS/JS |
|---|---|---|
| 1.024 px — 3 colunas | <img src="evidencias/bootstrap-vue/01-inicial-1024.png" width="320"> | <img src="evidencias/html-css-js/01-inicial-1024.png" width="320"> |
| 800 px — 2 colunas | <img src="evidencias/bootstrap-vue/02-inicial-800.png" width="320"> | <img src="evidencias/html-css-js/02-inicial-800.png" width="320"> |
| 360 px — 1 coluna | <img src="evidencias/bootstrap-vue/03-inicial-360.png" width="200"> | <img src="evidencias/html-css-js/03-inicial-360.png" width="200"> |

### Busca e filtros

| Teste | Bootstrap + Vue | HTML/CSS/JS |
|---|---|---|
| `Python` — 4 projetos | <img src="evidencias/bootstrap-vue/04-busca-python.png" width="320"> | <img src="evidencias/html-css-js/04-busca-python.png" width="320"> |
| `evasao` — Painel de evasão | <img src="evidencias/bootstrap-vue/05-busca-evasao.png" width="320"> | <img src="evidencias/html-css-js/05-busca-evasao.png" width="320"> |
| `evasao` + Dados — 1 projeto | <img src="evidencias/bootstrap-vue/06-evasao-dados.png" width="320"> | <img src="evidencias/html-css-js/06-evasao-dados.png" width="320"> |
| `evasao` + Web — nenhum | <img src="evidencias/bootstrap-vue/07-evasao-web.png" width="320"> | <img src="evidencias/html-css-js/07-evasao-web.png" width="320"> |
| `Python` + Web — nenhum | <img src="evidencias/bootstrap-vue/08-python-web.png" width="320"> | <img src="evidencias/html-css-js/08-python-web.png" width="320"> |
| Limpar filtros — 7 projetos | <img src="evidencias/bootstrap-vue/09-limpar-filtros.png" width="320"> | <img src="evidencias/html-css-js/09-limpar-filtros.png" width="320"> |

### Desafio

| Teste | Bootstrap + Vue | HTML/CSS/JS |
|---|---|---|
| `disponibilidade` + Automação | <img src="evidencias/bootstrap-vue/10-desafio-disponibilidade.png" width="320"> | <img src="evidencias/html-css-js/10-desafio-disponibilidade.png" width="320"> |
