export function logicos(idade) {
    const obrigatorio = idade >= 18 && idade <= 70;
    
    return {
        votoObrigatorio: obrigatorio
    };
}