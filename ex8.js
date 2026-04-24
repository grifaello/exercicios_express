export function vetor(){
    let lista = [1, 2, 3, 4, 5];

    return {
        lista,
        primeiro: lista[0],
        ultimo: lista[lista.length - 1]
    };
}