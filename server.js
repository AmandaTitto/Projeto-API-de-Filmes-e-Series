// ================Importação================
const express = require("express");

const app = express();

app.use(express.json());

// ================Rota: Principal================
app.get("/", (req, res) => {
    res.send("API DE FILMES")
});

// ================Portas================
const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Servidor rodando na porta http://localhost:${PORT}`)
});

// ================Banco de Dados Fictício: Filmes e Series================
const filmes = [
    {
        id: 1,
        titulo: "Interestelar",
        genero: "Ficção",
    },
    {
        id: 2,
        titulo: "Velosos e Furiosos",
        genero: "Ação",
    },
    {
        id: 3,
        titulo: "As Barquelas",
        genero: "Comédia",
    },
    {
        id: 4,
        titulo: "O Poderoso Chefão",
        genero: "Drama",
    },
    {
        id: 5,
        titulo: "Missão Impossível",
        genero: "Ação",
    },
    {
        id: 6,
        titulo: "Até Que a Morte Nos Separe",
        genro: "Comédia",
    },
    {
        id: 7,
        titulo: "Oblivion",
        genero: "Ficção",
    }
];

const series = [
    {
        id: 1,
        titulo: "Stranger Things",
        genero: "Ficção Científica"
    },
    {
        id: 2,
        titulo: "Friends",
        genero: "Comédia"
    },
    {
        id: 3,
        titulo: "O Mentalista",
        gnero: "Drama"
    }
];

// ================Rota: Filmes e Series================
app.get("/filmes", (req, res) => {
    res.json(filmes);
});

app.get("/series", (req, res) => {
    res.send(series);
});

// ================Parâmetros: Rotas================
app.get("/filmes/:id", (req, res) => {
    const idQueFoiPegoNaURL = Number(req.params.id);
    
    const filmeEncontrado = filmes.find(
        (filmes) => filmes.id === idQueFoiPegoNaURL,
    );

    res.json(filmeEncontrado);
});

// ================Parâmetros: Novos Filmes e Series================
app.post("/filmes", (req, res) => {
    const novoFilme = {
        id: filmes.length + 1,
        titulo: req.body.titulo,
        genero: req.body.genero
    };

    filmes.push(novoFilme);

    res.send(`O filme ${novoFilme.titulo} cadastrado com sucesso`);
});

app.post("/series", (req, res) => {
    const novaSerie = {
        id: series.length + 1,
        titulo: req.body.titulo,
        genero: req.body.genero
    };

    series.push(novaSerie);

    res.send(`A serie ${novaSerie.titulo} cadastrada com sucesso`);
});