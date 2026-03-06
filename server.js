// Importa o framework express
// require(): importe o modulo express, que se encontra dentro da pasta node_modules
const express = require('express')

// Cria a aplicação
const app = express()

//Adicionado Middleware
app.use(express.json())

// Cria uma rota
app.get('/', (req, res) => {
    res.send('Api de filmes')
})

//Define a porta onde o servidor vai rodar 
const PORT = 3000

// Servidor app, escute (listen) a nossa porta, e execute a função
app.listen(PORT, () => {
    console.log(`Servidor rodando na porta http://localhost:${PORT}`)
})


const filmes = [{
    id: 1,
    titulo: "Senhor dos anéis",
    genero: "Fantasia"
},
{
    id: 2,
    titulo: "Premonição",
    genero: "Terror"
},
{
    id: 3,
    titulo: "Os incriveis",
    genero: "Animação"
}]

app.get("/filmes", (req, res) => {
    res.json(filmes)
})

app.post("/filmes", (req, res) => {
    const novoFilme = {
        id: filmes.length + 1,
        titulo: req.body.titulo,
        genero: req.body.genero
    }

    filmes.push(novoFilme)
    res.send(`Filme ${novoFilme.titulo} cadastrado com sucesso!`)

})

app.get('/filmes/:id', (req, res) => {
    const id = Number(req.params.id)

    const filmeEncontrado = filmes.find(filmes => filmes.id === id)
    res.json(filmeEncontrado)
})

const series = [
    {
        id: 1,
        titulo: 'Breaking Bad',
        genero: 'Drama'
    },
    {
        id: 2,
        titulo: 'Greys Anatomy',
        genero: 'Drama'
    },
    {
        id: 3,
        titulo: 'O Mentalista',
        genero: 'Drama/Policial'
    },
    {
        id: 4,
        titulo: 'Friends',
        genero: 'Comédia'
    },
    {
        id: 5,
        titulo: 'Paradise',
        genero: 'Drama'
    },
    {
        id: 6,
        titulo: "Todo mundo odeia o Chris",
        genero: "Comédia"
    },
    {
        id: 7,
        titulo: 'Stranger Things',
        genero: 'Ficção Científica'
    },
    {
        id: 8,
        titulo: 'Arcane',
        genero: 'Animação'
    },
    {
        id: 9,
        titulo: 'Tulsa King',
        genero: 'Drama'
    },
    {
        id: 10,
        titulo: 'Sandman',
        genero: 'Fantasia'
    }
]

app.get('/series', (req, res) => {
    res.send(series)
})

app.post('/series', (req, res) => {

    const novaSerie = {
        id: series.length + 1,
        titulo: req.body.titulo,
        genero: req.body.genero
    }

    series.push(novaSerie)

    res.send(`Série ${novaSerie.titulo} cadastrada com sucesso!!`)

})