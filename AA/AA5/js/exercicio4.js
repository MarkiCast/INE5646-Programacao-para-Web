function funcEx4 () {
    const [a, b] = (prompt('Digite dois números:') || '1 2').split(/\s+/).map(Number);
    for (value of [a, b]) {
        switch (true) {
            case (value >= 30 && value <= 50):
                console.log(`${value} está no intervalo [30,50].`);
                break;
            case (value >= 60 && value <= 100):
                console.log(`${value} está no intervalo [60,100].`);
                break;
            default:
                console.log(`${value}\n O número informado não está em nenhum dos dois intervalos.`);
        }
    }
}
