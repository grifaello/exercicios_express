export function contagem(inicio) {
    let resposta = ""; 

    for (let i = inicio; i >= 10; i--) {
        resposta += i + " "; 
    }

    return resposta; 
}
