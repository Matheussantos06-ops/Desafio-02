const formulario = document.getElementById('formulario');
const telefone = document.getElementById('telefone');
const erroTelefone = document.getElementById('erro-telefone');

const email = document.getElementById('email');
const erroEmail = document.getElementById('erro-email');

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


});
