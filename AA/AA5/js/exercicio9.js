function haOnzeDigitos(cpf) {
    if (cpf.length == 11) {
        return true
    }
    return false
}

function todosOsOnzeDigitosSaoNumeros(cpf) {
    if (/^\d+$/.test(cpf)) {
        return true
    }
    return false
}

function osOnzeNumerosSaoDiferentes(cpf) {
    const cpfSet = new Set(cpf.split(''));
    if (cpfSet.size == 1) { 
        return false
    }
    return true
}

function oPrimeiroDigitoVerificadorEhValido(cpf) {
    for (let i = 0, soma = 0; i < 10; i++) {
        soma += (cpf[i] * (10 - i))
    }
    let resto = (soma*10)%11

    if (resto == 10) {
        resto = 0
    }

    if (resto == cpf[9]) {
        return true
    }
    return false
}

function oSegundoDigitoVerificadorEhValido(cpf) {
    let soma = 0
    for (let i = 0, sum = 0; i < 11; i++) {
        soma += (cpf[i] * (11 - i))
    }
    let resto = (soma*10)%11

    if (resto == 10) {
        resto = 0
    }
    
    if (resto == cpf[10]) {
        return true
    }
    return false
}





//------------------- Não edite abaixo ----------------------------
function validarCPF(validacao, cpf) {
    switch (validacao) {
        case "onzeDigitos": return haOnzeDigitos(cpf)
        case "onzeSaoNumeros": return todosOsOnzeDigitosSaoNumeros(cpf) && validarCPF("onzeDigitos", cpf)
        case "naoSaoTodosIguais": return osOnzeNumerosSaoDiferentes(cpf) && validarCPF("onzeSaoNumeros", cpf)
        case "verificador10": return oPrimeiroDigitoVerificadorEhValido(cpf) && validarCPF("naoSaoTodosIguais", cpf)
        case "verificador11": return oSegundoDigitoVerificadorEhValido(cpf) && validarCPF("verificador10", cpf)

        default:
            console.error(validacao+" é um botão desconhecido...")
            return false
    }
}


function tratadorDeCliqueExercicio9(nomeDoBotao) {
    const cpf = document.getElementById("textCPF").value

    const validacao = (nomeDoBotao === "validade") ? "verificador11": nomeDoBotao
    const valido = validarCPF(validacao, cpf)
    const validoString = valido ? "valido": "inválido"
    const validadeMensagem = "O CPF informado ("+cpf+") é "+ validoString
    console.log(validadeMensagem)

    if (nomeDoBotao !== "validade") {
        let divResultado = document.getElementById(validacao);
        divResultado.textContent = validoString
        divResultado.setAttribute("class", valido ? "divValidadeValido": "divValidadeInvalido")    
    } else {
        window.alert(validadeMensagem)
    }

    
}