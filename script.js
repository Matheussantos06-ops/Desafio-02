const formulario = document.getElementById('formulario');
const telefone = document.getElementById('telefone');
const erroTelefone = document.getElementById('erro-telefone');

const email = document.getElementById('email');
const erroEmail = document.getElementById('erro-email');

const dataNascimento = document.getElementById('date');
const erroData = document.getElementById('erro-date');

const cpf = document.getElementById('cpf');
const erroCpf = document.getElementById('erro-cpf');

function validarCpf(cpfDigitado) {
    const cpfLimpo = cpfDigitado.replace(/\D/g, "");

    if (cpfLimpo.length !== 11) {
        return false;
        
    }
    if (/^(\d)\1{10}$/.test(cpfLimpo)) {
    return false;
}
let soma = 0;

for (let i = 0; i < 9; i++) {
    soma += Number(cpfLimpo.charAt(i)) * (10 - i);
}
let primeiroDigito = (soma * 10) % 11;

if (primeiroDigito === 10) {
    primeiroDigito = 0;
}
if (primeiroDigito !== Number(cpfLimpo.charAt(9))) {
    return false;
}
soma = 0;

for (let i = 0; i < 10; i++) {
    soma += Number(cpfLimpo.charAt(i)) * (11 - i);
}
let segundoDigito = (soma * 10) % 11;

if (segundoDigito === 10) {
    segundoDigito = 0;
}

if (segundoDigito !== Number(cpfLimpo.charAt(10))) {
    return false;
}

return true;

}


formulario.addEventListener("submit", function (evento) {
    evento.preventDefault();
    const telefoneLimpo = telefone.value.replace(/\D/g, "");
    const temLetras = /[a-zA-Z]/.test(telefone.value);
    if (telefoneLimpo.length < 10 || telefoneLimpo.length > 11 || temLetras) {

    erroTelefone.textContent = "Insira um número de telefone válido";
} else {
    erroTelefone.textContent = "";
}
const formatoEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const emailValido = formatoEmail.test(email.value);
if (!emailValido) {
    erroEmail.textContent = "Insira um e-mail válido";
} else {
    erroEmail.textContent = "";
}

const dataDigitada = new Date(dataNascimento.value + "T00:00:00");
const hoje = new Date();
if (!dataNascimento.value || dataDigitada > hoje) {
    erroData.textContent = "Insira uma data de nascimento válida";
} else {
    erroData.textContent = "";
}   

const cpfValido = validarCpf(cpf.value);

if (!cpfValido) {
    erroCpf.textContent = "Insira um CPF válido";
} else {
    erroCpf.textContent = "";
}


});
