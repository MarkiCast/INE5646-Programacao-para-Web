function tratadorDeStringEx6 () {
    let mensagem = prompt('Digite a mensagem que deseja exibir:');
    const msgArray = mensagem.split('');
    msgArray.reverse();
    mensagem = msgArray.join('');
    console.log(mensagem);
}