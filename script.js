console.log("Golden Bank carregado com sucesso.");

// BOTÃO LATERAL
const botaoDeAcessibilidade = document.getElementById('botao-acessibilidade');
const opcoesDeAcessibilidade = document.getElementById('opcoes-acessibilidade');

botaoDeAcessibilidade.addEventListener('click', function () {
  botaoDeAcessibilidade.classList.toggle('rotacao-botao');
  opcoesDeAcessibilidade.classList.toggle('apresenta-lista');
});

// BOTÕES DE FUNÇÃO
const increase = document.getElementById('aumentar-fonte');
const decrease = document.getElementById('diminuir-fonte');
const gray = document.getElementById('grayscale');
const contrast = document.getElementById('high-contrast');
const reset = document.getElementById('reset');

// AUMENTAR FONTE
increase.addEventListener('click', () => {
  document.body.classList.add('big-font');
  document.body.classList.remove('small-font');
});

// DIMINUIR FONTE
decrease.addEventListener('click', () => {
  document.body.classList.add('small-font');
  document.body.classList.remove('big-font');
});

// TONS DE CINZA
gray.addEventListener('click', () => {
  document.body.classList.toggle('grayscale');
});

// ALTO CONTRASTE
contrast.addEventListener('click', () => {
  document.body.classList.toggle('high-contrast');
});

// RESET
reset.addEventListener('click', () => {
  document.body.classList.remove('big-font', 'small-font', 'grayscale', 'high-contrast');
});
