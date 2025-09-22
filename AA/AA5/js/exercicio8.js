function obterRegiaoFiscalAtravesDoCPFInformado(cpfInformado) {
    //edite esta função!
    let regiaoFiscal = undefined
    console.log(cpfInformado)
    
    codRegiao = cpfInformado.substring(8,9)
    switch (codRegiao) {
        case '0':
            regiaoFiscal = "Rio Grande do Sul"
            break;
        case '1':
            regiaoFiscal = "Distrito Federal, Goiás, Mato Grosso, Mato Grosso do Sul e Tocantins"
            break;
        case '2':
            regiaoFiscal = "Amazonas, Pará, Roraima, Amapá, Acre e Rondônia"
            break;
        case '3':
            regiaoFiscal = "Ceará, Maranhão e Piauí"
            break;
        case '4':
            regiaoFiscal = "Paraíba, Pernambuco, Alagoas e Rio Grande do Norte"
            break;
        case '5':
            regiaoFiscal = "Bahia e Sergipe"
            break;
        case '6':
            regiaoFiscal = "Minas Gerais"
            break;
        case '7':
            regiaoFiscal = "Rio de Janeiro e Espírito Santo"
            break;
        case '8':
            regiaoFiscal = "São Paulo"
            break;
        case '9':
            regiaoFiscal = "Paraná e Santa Catarina"
            break;
    }
    return regiaoFiscal
}



function tratadorDeCliqueExercicio8() {
    let textCPF = document.getElementById("textCPF")
	let textRegiao = document.getElementById("regiaoFiscal")

    const regiaoFiscal = obterRegiaoFiscalAtravesDoCPFInformado(textCPF.value);
    textRegiao.textContent = "Região fiscal: "+regiaoFiscal
}
