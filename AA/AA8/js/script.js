

// Ocultando e mostrando area de login e criar conta
function mostrarApenasLogin() {
    document.getElementById("login-body").style.display = "block";
    document.getElementById("nova-conta").style.display = "none";
    document.getElementById("divHome").style.display = "none";

    document.getElementById("loginForm").reset();
    document.getElementById('botaoLogin').style.display = "none";

}



function mostrarApenasConta() {
    document.getElementById("login-body").style.display = "none";
    document.getElementById("nova-conta").style.display = "block";
    document.getElementById("divHome").style.display = "none";

    document.getElementById("createAccount").reset();
    document.getElementById('botaoCriarConta').style.display = "none";
}

function mostrarApenasHome() {
    document.getElementById("login-body").style.display = "none";
    document.getElementById("nova-conta").style.display = "none";
    document.getElementById("divHome").style.display = "block";
}

// Campo de login
// Mostrando e ocultando botao de entrar

const loginForm = document.getElementById('login-body');
const field1 = document.getElementById('loginField');
const field2 = document.getElementById('login-password');

loginForm.addEventListener('input', function() {

//verifica se existe somente um @ e bloqueia a entrada de mais
    if ((field1.value.match(/@/g) || []).length > 1) {
        field1.value = field1.value.slice(0, -1);
    }


//Verifica se estao vazios
    if (field1.value !== '' && field2.value !== '') {
        document.getElementById('botaoLogin').style.display = "block";
    } else {
        document.getElementById('botaoLogin').style.display = "none";
    }
});

//Muda comportamento da visibilidade da senha
const olho = document.getElementById('olho');
const senhaInput = document.getElementById('login-password');
let senhaVisivel = false;

olho.addEventListener('click', function() {
    senhaVisivel = !senhaVisivel;
    if (senhaVisivel) {
        senhaInput.type = 'text';
        olho.src = 'https://cdn0.iconfinder.com/data/icons/ui-icons-pack/100/ui-icon-pack-14-512.png';
    } else {
        senhaInput.type = 'password';
        olho.src = 'https://cdn0.iconfinder.com/data/icons/ui-icons-pack/100/ui-icon-pack-15-512.png';
    }
});

// Remove a visibilidade da senha quando o campo perde o foco
senhaInput.addEventListener('blur', function() {
    senhaInput.type = 'password';
    olho.src = 'https://cdn0.iconfinder.com/data/icons/ui-icons-pack/100/ui-icon-pack-15-512.png';
    senhaVisivel = false;
});

//CAMPO DE CRIAR CONTA

function validaTextoEmBranco(campo, statusId, nomeCampo) {

    if (campo.value === '') {
        document.getElementById(statusId).innerText = nomeCampo + ' não pode ficar em branco.';
        document.getElementById(statusId).style.color = 'red';
    } else {
        document.getElementById(statusId).innerText = '*';
        document.getElementById(statusId).style.color = 'green';
    }

    if(nomeCampo === 'E-mail') {
        if ((campo.value.match(/@/g) || []).length != 1) {
        document.getElementById(statusId).innerText = nomeCampo + ' deve conter um e apenas um @.';
        document.getElementById(statusId).style.color = 'red';
        }
    }
};

// Validação de CPF

class CPF {
    constructor(valor) {
        this.valor = valor.replace(/[^\d]+/g, '');

        if (this.valor.length !== 11) {
            throw new Error('CPF deve conter 11 dígitos.');
        }
        if (/^(\d)\1{10}$/.test(this.valor)) {
            throw new Error('CPF não pode conter todos os dígitos iguais.');
        }
        if (!this.validaCPF()) {
            throw new Error('CPF inválido.');
        }
    }

    validaCPF() {
        let soma = 0;
        let resto;

        // Valida primeiro dígito
        for (let i = 1; i <= 9; i++) {
            soma += parseInt(this.valor.substring(i - 1, i)) * (11 - i);
        }
        resto = (soma * 10) % 11;
        if ((resto === 10) || (resto === 11)) resto = 0;
        if (resto !== parseInt(this.valor.substring(9, 10))) return false;

        // Valida segundo dígito
        soma = 0;
        for (let i = 1; i <= 10; i++) {
            soma += parseInt(this.valor.substring(i - 1, i)) * (12 - i);
        }
        resto = (soma * 10) % 11;
        if ((resto === 10) || (resto === 11)) resto = 0;
        if (resto !== parseInt(this.valor.substring(10, 11))) return false;

        return true;
    }
}

// Função para validar o campo CPF e mostrar status
function validarCPF(campo, statusId) {
    try {
        new CPF(campo.value);
        document.getElementById(statusId).innerText = '*';
        document.getElementById(statusId).style.color = 'green';
    } catch (e) {
        document.getElementById(statusId).innerText = e.message;
        document.getElementById(statusId).style.color = 'red';
    }
}

// Validacão de senha
function validarSenha(campo, statusId) {
    const senha = campo.value;
    let mensagem = '';
}