# Pitch (3 min) e Respostas da Arguição – Café Aroma

## PARTE 1 – Roteiro do Pitch (≈ 3 minutos)

**1. Qual é a proposta? (30 s)**
"Meu projeto é o site de uma cafeteria fictícia, o Café Aroma. Nele o cliente conhece a cafeteria, vê o cardápio com preços, filtra por cafés, doces ou salgados, confere os horários e faz uma reserva."

**2. Como foi desenvolvido o protótipo? (40 s)**
"Comecei com wireframes de baixa fidelidade, um para computador e outro para celular. Organizei as seções na ordem do que o cliente quer saber: que lugar é esse, o que tem no cardápio, se está aberto e como reservar. No celular o cardápio vira uma coluna só e o menu vira um botão hambúrguer."

**3. Decisões de design e usabilidade (50 s)**
"Escolhi cores de café — creme, marrom e caramelo no tema escuro — e uma fonte com serifa nos títulos para passar aconchego. O menu fica fixo no topo. Os itens do cardápio estão em cards iguais com o preço em destaque, que é o que o cliente mais procura. Para acessibilidade usei tags semânticas, labels, foco visível, link de pular para o conteúdo e atributos ARIA."

**4. Recursos de HTML, CSS e JS (60 s)**
"No HTML usei header, nav, main, section, article, address e footer. No CSS usei variáveis de cor, Flexbox, Grid e duas media queries. No JavaScript fiz quatro funcionalidades com eventos e manipulação do DOM: o menu mobile, o tema claro/escuro com localStorage, o filtro do cardápio e a validação da reserva."
*(Mostrar ao vivo: trocar o tema, filtrar "Doces", tentar reservar com o formulário vazio e depois preenchido, diminuir a janela para mostrar o menu ☰.)*

---

## PARTE 2 – Respostas às perguntas da professora

### 🖍️ Prototipação

**Que tipo de protótipo você fez e por quê?**
Wireframe de baixa fidelidade (só caixas e textos), em versão desktop e mobile. Escolhi baixa fidelidade porque é rápido e me fez focar na organização do conteúdo antes das cores e detalhes.

**Como decidiu a ordem das seções?**
Pelo que o cliente quer saber: Início/Sobre (que lugar é esse) → Cardápio (o que tem e quanto custa) → Horários (está aberto?) → Reserva (como garantir a mesa). O cardápio é o mais importante, por isso o botão "Ver cardápio" já aparece no início.

**Por que fez versão mobile?**
Quem procura uma cafeteria geralmente está na rua, pelo celular. No protótipo mobile planejei: uma coluna só, horários empilhados e menu escondido no botão ☰.

**O site final ficou igual ao protótipo?**
A estrutura sim. As cores e fontes foram definidas depois, no CSS, porque o wireframe não define aparência.

**Quais princípios de UX/UI aplicou?**
- **Consistência:** todos os itens do cardápio têm o mesmo formato (nome, descrição, preço).
- **Hierarquia visual:** título grande no início, h2 nas seções, h3 nos itens, preço em negrito e colorido.
- **Feedback:** hover nos botões e cards, filtro ativo destacado, mensagem de erro/sucesso na reserva.
- **Simplicidade:** página única, menu com só 4 itens.
- **Identidade visual:** cores e fonte que lembram café e aconchego.

**O que é usabilidade e acessibilidade no seu site?**
Usabilidade = ser fácil de usar (menu sempre visível, filtro para achar rápido, preço em destaque). Acessibilidade = qualquer pessoa conseguir usar, inclusive com leitor de tela ou só teclado: tags semânticas, `label`, `aria-label`, `aria-live`, foco visível, link "Pular para o conteúdo" e bom contraste.

---

### 📄 HTML

**Como a página está estruturada?**
`<header>` (logo, menu e botão de tema) → `<main>` com 5 `<section>` (inicio, sobre, cardapio, horarios, reserva) → `<footer>`. O CSS e o JS ficam em arquivos separados, ligados com `<link>` e `<script>`.

**O que é HTML semântico?**
É usar tags que dizem o **significado** do conteúdo, não só a aparência. Ex.: `<nav>` diz "isto é navegação", `<article>` diz "isto é um conteúdo independente", `<address>` diz "isto é informação de contato". Ajuda leitores de tela, o Google (SEO) e quem lê o código.

**Diferença entre `<section>` e `<div>`?**
`<section>` é uma parte temática da página, com título (cada seção tem um `<h2>`). `<div>` é só uma caixa sem significado, usada para organizar ou estilizar (ex.: `.reserva-grade`, `.filtros`).

**Por que cada item do cardápio é um `<article>`?**
Porque cada item faz sentido sozinho: é um conteúdo independente, com nome, descrição e preço.

**Por que usou `<address>`?**
É a tag semântica para informações de contato (endereço, telefone, Instagram).

**Para que serve o `<meta name="viewport">`?**
Faz a página usar a largura real do celular. Sem ele, o celular mostraria a versão de computador miniaturizada e as media queries não funcionariam.

**Para que servem os atributos `data-filtro` e `data-categoria`?**
São atributos personalizados (`data-*`) que guardam informação para o JavaScript. Cada botão tem um `data-filtro` (ex.: `"doces"`) e cada card tem um `data-categoria`. O JS lê com `.dataset` e compara os dois.

**Por que cada `input` tem um `<label for="...">`?**
O `for` liga o texto ao campo pelo `id`. Clicar no texto foca o campo e o leitor de tela anuncia o nome do campo.

**Por que tipos diferentes de input (`text`, `email`, `number`)?**
O tipo certo melhora a usabilidade: no celular, `email` abre o teclado com @ e `number` abre o teclado numérico. `min="1"` e `max="10"` indicam o limite de pessoas.

**O que faz o `novalidate` no formulário?**
Desliga a validação automática do navegador, para que a validação seja feita pelo meu JavaScript, com minhas mensagens.

**O que é `aria-label`, `aria-expanded`, `aria-hidden` e `aria-live`?**
- `aria-label`: dá um nome para botões que só têm ícone (☰, 🌙).
- `aria-expanded`: diz se o menu está aberto (`true`) ou fechado (`false`).
- `aria-hidden="true"`: esconde do leitor de tela o círculo com ☕, que é só decoração.
- `aria-live="polite"`: faz o leitor de tela ler a mensagem da reserva quando ela muda.

**O que é o link `tel:`?**
No celular, tocar no telefone já abre a ligação.

**Por que `defer` no `<script>`?**
Faz o script rodar só depois que todo o HTML carregou. Assim, o `getElementById` encontra os elementos.

**Por que `rel="noopener"` no link do Instagram?**
Por segurança: a página aberta em nova aba (`target="_blank"`) não consegue controlar a minha.

---

### 🎨 CSS

**Como o CSS está ligado ao HTML?**
Pelo `<link rel="stylesheet" href="css/style.css">` dentro do `<head>` (CSS externo).

**Quais seletores você usou?**
- **Tag:** `body`, `h2`, `a`, `input`, `form`
- **Classe:** `.card`, `.botao`, `.menu`, `.preco`
- **Descendente:** `.menu a`, `.card p`, `.horario strong`
- **Pseudo-classe:** `:hover`, `:focus`, `:focus-visible`
- **Combinação de classes:** `.filtro.ativo`, `.menu.aberto`
- **Universal:** `*` (zera margens e define `box-sizing`)
- **Agrupamento:** `h1, h2, h3`
- **ID:** não estilizei por id (uso id para o JS e para as âncoras do menu); preferi classes por serem reutilizáveis.

**O que são as variáveis CSS (`--cor-primaria`)?**
Valores definidos uma vez no `:root` e usados com `var(--cor-primaria)`. Se eu mudar o marrom ali, muda no site inteiro. O tema escuro é só a regra `body.escuro` trocando os valores dessas variáveis.

**Onde usou Flexbox e onde usou Grid?**
- **Flexbox** (uma dimensão – linha ou coluna): cabeçalho, menu, seção inicial, botões de filtro, formulário.
- **Grid** (linhas e colunas): cardápio (3 colunas), horários (3 colunas), reserva (formulário + endereço).

**O que significa `grid-template-columns: repeat(3, 1fr)`?**
Cria 3 colunas iguais. `1fr` = uma fração do espaço disponível.

**E `2fr 1fr` na reserva?**
Duas colunas: o formulário ocupa 2 partes e o endereço 1 parte (o formulário fica com o dobro da largura).

**O que é `box-sizing: border-box`?**
Faz a largura do elemento incluir o padding e a borda, ficando mais fácil calcular tamanhos.

**O que faz `position: sticky` no cabeçalho?**
O cabeçalho rola normalmente até chegar ao topo e então fica grudado lá.

**Como fez o design responsivo?**
1. `meta viewport` no HTML.
2. Medidas flexíveis (`%`, `rem`, `fr`, `max-width`).
3. Duas media queries:
   - `@media (max-width: 768px)`: menu vira botão ☰, seção inicial em coluna, cardápio em 2 colunas, horários e reserva em 1 coluna.
   - `@media (max-width: 480px)`: cardápio em 1 coluna (celular pequeno).

**O que é media query?**
Uma regra do CSS que só vale quando a condição é verdadeira, por exemplo quando a tela tem no máximo 768px de largura.

**Diferença entre `px`, `rem` e `%`?**
`px` é fixo; `rem` é relativo ao tamanho da fonte da página (respeita o zoom do usuário); `%` é relativo ao elemento pai.

**O que fazem `transition` e `transform`?**
`transform: translateY(-4px)` levanta o card no hover; `transition` faz essa mudança acontecer suavemente.

**Por que `font-style: normal` no `.endereco`?**
A tag `<address>` vem em itálico por padrão no navegador; tirei para ficar igual ao resto do texto.

**Como o menu some no celular?**
Dentro da media query, `.menu` tem `display: none`. Quando o JS adiciona a classe `aberto`, a regra `.menu.aberto { display: flex; }` faz ele aparecer.

---

### ⚙️ JavaScript

**Quais funcionalidades você fez em JS?**
1. Menu mobile (abre/fecha)
2. Tema claro/escuro salvo no navegador
3. Filtro do cardápio
4. Validação do formulário de reserva
5. Ano atual no rodapé

**Quais variáveis usou? Por que `const`?**
Ex.: `btnMenu`, `menu`, `btnTema`, `cards`, `form`, `erros`, `qtd`. Usei `const` porque essas variáveis não recebem outro valor depois. Usaria `let` se o valor precisasse mudar. Não usei `var` porque é a forma antiga e tem problemas de escopo.

**Quais funções você criou?**
- `aplicarTema(tema)`: recebe `'escuro'` ou `'claro'` e muda a classe do body, o ícone e o `aria-label` do botão.
- `marcarErro(campo)`: coloca a borda vermelha e o `aria-invalid` no campo com erro.
- Além disso, funções anônimas dentro de cada `addEventListener`.

**O que é um evento? Quais você usou?**
Evento é algo que acontece na página e que o JS pode "escutar". Usei:
- `click`: botão de menu, botão de tema, botões de filtro, links do menu.
- `submit`: envio do formulário de reserva.

**O que faz o `addEventListener`?**
Registra uma função que será executada quando o evento acontecer. Ex.: `btnTema.addEventListener('click', function () { ... })` → ao clicar, troca o tema.

**O que é o `localStorage`?**
Um armazenamento do navegador que guarda dados mesmo depois de fechar a página. Uso `localStorage.setItem('tema', novoTema)` para salvar e `localStorage.getItem('tema')` para ler quando a página abre.

**Como funciona o filtro do cardápio?**
Ao clicar num botão, leio `botao.dataset.filtro` (ex.: `"doces"`). Depois percorro todos os cards com `forEach`: se o filtro for `"todos"` ou igual ao `data-categoria` do card, removo a classe `escondido`; senão, adiciono. Também marco só o botão clicado como `ativo`.

**Como funciona a validação da reserva?**
1. `evento.preventDefault()` impede a página de recarregar.
2. Verifico cada campo com `if`: nome vazio (`trim() === ''`), e-mail sem `@` ou `.`, número de pessoas vazio, menor que 1 ou maior que 10.
3. Cada erro vai para o array `erros` com `push`, e o campo recebe a borda vermelha.
4. Se o array tiver itens, mostro "Preencha ..." juntando os erros com `join(', ')`. Senão, mostro "Obrigado, Nome! Reserva para X pessoa(s) recebida." e limpo o form com `form.reset()`.

**Por que usou `Number()`?**
O valor de um `input` sempre chega como texto (string), mesmo no tipo `number`. `Number()` converte para número para eu poder comparar com `< 1` e `> 10`.

**O que é `preventDefault()`?**
Cancela o comportamento padrão do navegador. No `submit`, o padrão é recarregar a página/enviar para um servidor.

**O que é `trim()`?**
Remove espaços do começo e do fim do texto. Assim, um nome só com espaços conta como vazio.

**O que é template string?**
Texto entre crases que aceita variáveis com `${ }`. Ex.: `` `Obrigado, ${nome.value.trim()}! Reserva para ${qtd} pessoa(s)` ``.

**O que é o operador ternário usado no menu?**
`aberto ? '✕' : '☰'` é um if/else curto: se `aberto` for verdadeiro, usa `'✕'`; senão, `'☰'`.

**Para que serve o `||` (ou) e o `!` (não)?**
`||`: basta uma condição ser verdadeira (ex.: vazio **ou** menor que 1 **ou** maior que 10). `!`: inverte (ex.: `!email.value.includes('@')` = "o e-mail **não** tem @").

---

### 🌳 DOM

**O que é o DOM?**
DOM (Document Object Model) é a representação da página HTML como uma árvore de objetos que o JavaScript pode ler e modificar. Cada tag vira um "nó" que o JS consegue acessar.

**Como o JS seleciona os elementos?**
- `document.getElementById('btn-menu')` → pega **um** elemento pelo id.
- `document.querySelectorAll('.card')` → pega **todos** os elementos com aquela classe (uma lista, percorrida com `forEach`).

**Como o JS altera a página?**
- **Classes:** `classList.add`, `remove`, `toggle`, `contains` (ex.: `escuro` no body, `aberto` no menu, `escondido` nos cards, `ativo` no filtro).
- **Texto:** `textContent` (troca ☰ por ✕, mostra a mensagem da reserva, escreve o ano).
- **Atributos:** `setAttribute('aria-expanded', ...)`, `removeAttribute('aria-invalid')`.
- **Atributos data:** `dataset.filtro` e `dataset.categoria`.
- **Classe inteira:** `mensagemForm.className = 'mensagem-form erro'`.
- **Valores dos campos:** `nome.value` para ler o que o cliente digitou.

**Por que você muda classes em vez de mudar o estilo direto pelo JS?**
Para separar responsabilidades: o CSS cuida da aparência e o JS só liga/desliga classes. Fica mais organizado e fácil de manter.

**Dê um exemplo completo de interação com o DOM.**
Filtro "Doces": o cliente clica no botão (evento `click`) → o JS lê `botao.dataset.filtro` = `"doces"` → tira a classe `ativo` de todos os botões e coloca só no clicado → percorre os 6 cards; os que têm `data-categoria="doces"` perdem a classe `escondido`, os outros ganham → o CSS `.escondido { display: none; }` some com eles → aparecem só Bolo de Cenoura e Brownie.

**Como o ano do rodapé é preenchido?**
`new Date().getFullYear()` pega o ano atual e `textContent` escreve dentro do `<span id="ano">`.
