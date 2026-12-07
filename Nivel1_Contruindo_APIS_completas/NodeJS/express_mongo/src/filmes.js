import express from "express";

const filme = express();

filme.use(express.json());

const filmes = [
    {
        id: 1,
        titulo: "Um Drink no Inferno"
    },
    {
        id: 2,
        titulo: "Uma Noite de Crimes Arnárquicas"
    },
];

function buscarFilme(id){
    return filmes.findIndex(filme => {
        return filme.id === Number(id);
    });
};

// essa rota GET, trás os dados do array de filmes
filme.get("/filmes",(req, res) =>{
    res.status(200).json(filmes);
});

// essa rota GET, trás dados específicos por ID
filme.get("/filmes/:id", (req, res) =>{
    const index = buscarFilme(req.params.id);
    res.status(200).json(filmes[index]);
});

// essa rota POST, adiciona novos livros
filme.post("/filmes", (req, res) =>{
    filmes.push(req.body);
    res.status(201).send("Filme cadastrado com sucesso!")
});

// essa rota PUT, atualiza informaçoes do filme via id
filme.put("/filmes/:id",(req, res) =>{
    const index = buscarFilme(req.params.id);
    filmes[index].titulo = req.body.titulo;
    res.status(200).json(filmes);
});

// essa rota DELETE, deleta um filme
filme.delete("/filmes/:id", (req, res) => {
    const index = buscarFilme(req.params.id);
    filmes.splice(index, 1);
    res.status(200).send("Filme resolvido com sucesso")
})

export default filme;
