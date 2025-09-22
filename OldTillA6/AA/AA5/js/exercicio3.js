function tratadorDeStringEx3 () {
    let mensagem = prompt('Digite a mensagem que deseja exibir:');
    const msgArray = mensagem.split('');
    msgArray.shift();
    msgArray.pop();
    mensagem = msgArray.join('');
    alert(mensagem);
}