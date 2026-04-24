import express from 'express'

import { aritmeticos } from './ex1.js'
import { ifElse } from './ex2.js'
import { logicos } from './ex3.js'
import { relacionais } from './ex4.js'
import { contagem } from './ex5.js'
import { switchCase } from './ex6.js'
import { exercicioVariavel } from './ex7.js'
import { vetor } from './ex8.js'

const app = express()

app.get('/ex1/:a/:b', (req, res) => {
    const { a, b } = req.params;
    const resultado = a + b;
    res.send(aritmeticos(Number(a), Number(b)));
})

app.get('/ex2/:nota', (req, res) => {
    const { nota } = req.params;
    const notaFinal = ifElse(Number(nota));
    
    res.send(notaFinal);
})

app.get('/ex3/:idade', (req, res) => {
    const { idade } = req.params;
    const resultado = logicos(Number(idade));
    res.send(resultado);
})

app.get('/ex4/:vendas', (req, res) => {
    const { vendas } = req.params; 
    const resultado = relacionais(Number(vendas));
    res.send(resultado); 
});

app.get('/ex5/:n', (req, res) => {
    const n = Number(req.params.n); 
    
    const resultado = contagem(n); 
    
    res.send(resultado); 
});

app.get('/ex6.js/:numero', (req, res) => {
    const { numero } = req.params;
    const resultado = switchCase(numero);
    res.send(resultado);
});

app.get('/ex7/:anoNascimento', (req, res) => {
    const { anoNascimento } = req.params;
    
    const resultado = exercicioVariavel(anoNascimento); 
    
    res.send({ idade: resultado }); 
});

app.get('/ex8/:valor', (req, res) => {
    const { valor } = req.params;
    const resultado = vetor(valor);
    res.send(resultado);
});

 app.listen(3000, () => {
    console.log('Server is running on http://localhost:3000')
  })