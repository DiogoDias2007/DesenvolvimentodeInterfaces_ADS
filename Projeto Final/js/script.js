// ===== 1. MENU MOBILE (abre e fecha) =====
const btnMenu = document.getElementById('btn-menu');
const menu = document.getElementById('menu');

btnMenu.addEventListener('click', function () {
  // toggle: adiciona a classe se não tiver, remove se tiver. Retorna true se ficou aberto.
  const aberto = menu.classList.toggle('aberto');
  btnMenu.setAttribute('aria-expanded', aberto);
  btnMenu.textContent = aberto ? '✕' : '☰';
});

// Fecha o menu quando a pessoa clica em um link
const linksMenu = document.querySelectorAll('.menu a');
linksMenu.forEach(function (link) {
  link.addEventListener('click', function () {
    menu.classList.remove('aberto');
    btnMenu.setAttribute('aria-expanded', 'false');
    btnMenu.textContent = '☰';
  });
});

// ===== 2. TEMA CLARO / ESCURO (com localStorage) =====
const btnTema = document.getElementById('btn-tema');

function aplicarTema(tema) {
  if (tema === 'escuro') {
    document.body.classList.add('escuro');
    btnTema.textContent = '☀️';
    btnTema.setAttribute('aria-label', 'Ativar tema claro');
  } else {
    document.body.classList.remove('escuro');
    btnTema.textContent = '🌙';
    btnTema.setAttribute('aria-label', 'Ativar tema escuro');
  }
}

// Ao carregar a página, usa o tema salvo da última visita
aplicarTema(localStorage.getItem('tema'));

btnTema.addEventListener('click', function () {
  const novoTema = document.body.classList.contains('escuro') ? 'claro' : 'escuro';
  aplicarTema(novoTema);
  localStorage.setItem('tema', novoTema); // salva a escolha no navegador
});

// ===== 3. FILTRO DO CARDÁPIO =====
const botoesFiltro = document.querySelectorAll('.filtro');
const cards = document.querySelectorAll('.card');

botoesFiltro.forEach(function (botao) {
  botao.addEventListener('click', function () {
    const filtro = botao.dataset.filtro; // lê o atributo data-filtro

    // Marca só o botão clicado como ativo
    botoesFiltro.forEach(function (b) {
      b.classList.remove('ativo');
      b.setAttribute('aria-pressed', 'false');
    });
    botao.classList.add('ativo');
    botao.setAttribute('aria-pressed', 'true');

    // Mostra ou esconde cada card
    cards.forEach(function (card) {
      if (filtro === 'todos' || card.dataset.categoria === filtro) {
        card.classList.remove('escondido');
      } else {
        card.classList.add('escondido');
      }
    });
  });
});

// ===== 4. VALIDAÇÃO DO FORMULÁRIO DE RESERVA =====
const form = document.getElementById('form-reserva');
const mensagemForm = document.getElementById('mensagem-form');

form.addEventListener('submit', function (evento) {
  evento.preventDefault(); // impede a página de recarregar

  const nome = document.getElementById('nome');
  const email = document.getElementById('email');
  const pessoas = document.getElementById('pessoas');
  const erros = [];

  // Limpa os erros da tentativa anterior
  [nome, email, pessoas].forEach(function (campo) {
    campo.classList.remove('campo-erro');
    campo.removeAttribute('aria-invalid');
  });

  if (nome.value.trim() === '') {
    erros.push('o nome');
    marcarErro(nome);
  }
  if (!email.value.includes('@') || !email.value.includes('.')) {
    erros.push('um e-mail válido');
    marcarErro(email);
  }
  // Number() transforma o texto digitado em número
  const qtd = Number(pessoas.value);
  if (pessoas.value === '' || qtd < 1 || qtd > 10) {
    erros.push('o número de pessoas (de 1 a 10)');
    marcarErro(pessoas);
  }

  if (erros.length > 0) {
    mensagemForm.textContent = 'Preencha ' + erros.join(', ') + '.';
    mensagemForm.className = 'mensagem-form erro';
  } else {
    // Template string: monta o texto com as variáveis dentro
    mensagemForm.textContent = `Obrigado, ${nome.value.trim()}! Reserva para ${qtd} pessoa(s) recebida.`;
    mensagemForm.className = 'mensagem-form sucesso';
    form.reset(); // limpa os campos
  }
});

function marcarErro(campo) {
  campo.classList.add('campo-erro');
  campo.setAttribute('aria-invalid', 'true');
}

// ===== 5. ANO ATUAL NO RODAPÉ =====
document.getElementById('ano').textContent = new Date().getFullYear();
