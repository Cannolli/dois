const form = document.getElementById('loginForm');
const emailInput = document.getElementById('email');
const senhaInput = document.getElementById('senha');
const mensagem = document.getElementById('mensagem');

form.addEventListener('submit', function (e) {
  e.preventDefault(); // Evita envio automático

  let emailValido = emailInput.value.includes('@');
  let senhaValida = senhaInput.value.length >= 8;

  // Remove classes anteriores
  emailInput.classList.remove('valido', 'invalido');
  senhaInput.classList.remove('valido', 'invalido');

  // Aplica classes com base na validação
  if (emailValido) {
    emailInput.classList.add('valido');
  } else {
    emailInput.classList.add('invalido');
  }

  if (senhaValida) {
    senhaInput.classList.add('valido');
  } else {
    senhaInput.classList.add('invalido');
  }

  // Exibe mensagem
  if (emailValido && senhaValida) {
    mensagem.textContent = "Login efetuado com sucesso!";
    mensagem.style.color = "green";
  } else {
    mensagem.textContent = "Por favor, preencha os campos corretamente.";
    mensagem.style.color = "red";
  }
});
