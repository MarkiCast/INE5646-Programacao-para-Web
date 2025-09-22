function tratadorDeCliqueExercicio2() {
    // atualize esta função para
    // exibir um alerta com a hora 
    // atual no seguinte formato:
    // Horário: 8 PM : 40m : 28s
    
    let now = new Date();
    let hours = now.getHours().toString();
    let minutes = now.getMinutes().toString();
    let seconds = now.getSeconds().toString();
    
    if (hours > 12) {
        perido = "PM";
    } else {   
        perido = "AM";  
    };
    let temp = `Horário: ${hours} ${perido} : ${minutes}m : ${seconds}s`;
    alert(temp);
}