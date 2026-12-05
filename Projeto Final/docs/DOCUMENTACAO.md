# Documentação do Projeto – Café Aroma

## 1. Proposta
Criar o site de uma cafeteria fictícia, o **Café Aroma**, onde o cliente consegue conhecer o lugar, ver o cardápio com preços, consultar os horários e fazer uma reserva.

**Público-alvo:** clientes e possíveis clientes da cafeteria, que muitas vezes acessam pelo celular.
**Objetivo do usuário:** descobrir rapidamente o que tem no cardápio, quanto custa, se está aberto e reservar uma mesa.

## 2. Etapas do desenvolvimento

| Etapa | O que foi feito |
|---|---|
| 1. Planejamento | Defini o tema, o público e as seções: Início, Sobre, Cardápio, Horários, Reserva. |
| 2. Prototipação | Desenhei wireframes de baixa fidelidade (desktop e mobile) na pasta `prototipo/`. |
| 3. HTML | Montei a estrutura com tags semânticas, seguindo o wireframe. |
| 4. CSS | Criei a paleta de cores de café com variáveis, layout com Flexbox/Grid e responsividade com media queries. |
| 5. JavaScript | Adicionei menu mobile, tema escuro, filtro do cardápio e validação da reserva. |
| 6. Testes | Testei em tela grande e pequena, navegação só pelo teclado e o formulário com dados errados e certos. |

## 3. Protótipo
- **Tipo:** wireframe de baixa fidelidade (só caixas e textos, sem cores), feito em SVG.
- **Por que baixa fidelidade:** é rápido de fazer e foca na **organização** do conteúdo antes de pensar em cores.
- **Ordem das seções:** segue o que o cliente quer saber: "que lugar é esse?" (Início/Sobre) → "o que tem para comer e quanto custa?" (Cardápio) → "está aberto?" (Horários) → "como reservo?" (Reserva).
- **Cardápio em destaque:** é a parte mais importante, por isso o botão "Ver cardápio" já aparece no início.
- **Desktop x Mobile:** no desktop o cardápio tem 3 colunas; no celular vira 1 coluna e o menu vira o botão ☰.

## 4. Decisões de UX/UI
- **Página única (one page)** com menu de âncoras: simples, tudo num lugar só.
- **Menu fixo no topo** (`position: sticky`): o cliente sempre consegue ir para o cardápio ou a reserva.
- **Cores de café:** fundo creme, textos marrom-escuro e destaque marrom; no tema escuro, destaque caramelo. Combinam com a identidade de uma cafeteria.
- **Fonte com serifa (Georgia) nos títulos:** visual acolhedor e tradicional; texto comum em fonte sem serifa para facilitar a leitura.
- **Cards iguais** para os itens: nome, descrição e preço sempre no mesmo lugar, fácil de comparar.
- **Preço em destaque** (negrito e cor primária): é a informação que o cliente mais procura.
- **Filtro por categoria:** o cliente vê só o que interessa (ex.: só doces).
- **Feedback visual:** hover nos botões e cards; mensagem verde/vermelha na reserva.

## 5. Usabilidade e acessibilidade
- `lang="pt-BR"`: o leitor de tela pronuncia em português.
- **Tags semânticas** (`header`, `nav`, `main`, `section`, `article`, `address`, `footer`).
- **Link "Pular para o conteúdo"**: aparece ao apertar Tab.
- **`label` ligado a cada campo** (`for` = `id`).
- **`aria-label`** nos botões que só têm ícone (☰ e 🌙); o círculo com ☕ é decorativo e tem `aria-hidden="true"`.
- **`aria-expanded`** no menu e **`aria-pressed`** nos filtros.
- **`aria-live`** na mensagem do formulário e **`aria-invalid`** nos campos com erro.
- **Foco visível** (`:focus-visible`) para quem usa teclado.
- **Contraste** adequado nos dois temas.
- **Telefone clicável** (`tel:`): no celular abre a ligação direto.
- O erro do formulário não depende só da cor: há texto explicando.

## 6. Recursos utilizados

**HTML:** tags semânticas, `<address>`, formulário com `label`/`input` (`text`, `email`, `number`), atributos `data-*`, atributos ARIA, `meta viewport`, links `tel:`.

**CSS:** variáveis (`:root`), seletores de tag/classe/descendente/pseudo-classe (`:hover`, `:focus-visible`), Flexbox, Grid, `position: sticky`, `transition`, `transform`, `linear-gradient`, duas media queries (`768px` e `480px`).

**JavaScript:** `getElementById`, `querySelectorAll`, `addEventListener` (eventos `click` e `submit`), `classList` (`add`, `remove`, `toggle`, `contains`), `setAttribute`, `textContent`, `dataset`, `forEach`, `if/else`, funções, arrays, `Number()`, template string, `localStorage`, `preventDefault`, `Date`.

## 7. Dificuldades e soluções
- **Menu mobile:** o menu precisava sumir no celular. Solução: escondê-lo com CSS e criar uma classe `aberto` que o JavaScript liga/desliga.
- **Tema escuro sem repetir CSS:** usei variáveis de cor; o tema escuro só troca os valores delas.
- **Formulário recarregava a página:** resolvido com `evento.preventDefault()`.
- **Número de pessoas vem como texto:** o valor de um `input` é sempre texto; usei `Number()` para converter e comparar.

## 8. Melhorias futuras
- Enviar a reserva de verdade (por e-mail ou WhatsApp).
- Fotos reais dos produtos.
- Escolher data e horário na reserva.
- Publicar no GitHub Pages.
