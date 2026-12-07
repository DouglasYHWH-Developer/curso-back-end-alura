const livroAtual = { id: 1, titulo: "Clean Code", paginas: 464 };
const atualizacao = { paginas: 500, disponivel: true };

const livroAtualizado = { ...livroAtual, ...atualizacao };
console.log(livroAtualizado);

const payload = { id: 10, titulo: "Refactoring", autor: "Martin Fowler" };

//const { id, ...dadosParaSalvar } = payload;
//console.log(dadosParaSalvar);

const filme = { id: 1, titulo: "Matrix", ano: 1999 };

const { id, ...dadosFilme } = filme;
console.log(dadosFilme);