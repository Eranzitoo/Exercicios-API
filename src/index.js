// Importar Express
const express = require('express');

// Criar app Express
const app = express();
// Constante para a porta padrão
const PORT = 3000;

let proximoId = 1;

// Middlewares
app.use(express.json());

// Rotas (Endpoints)
app.get('/', (req, res) => {
    const paginaHtml = `
        <!DOCTYPE html>
        <html>
        <head><title>Página de Teste</title></head>
        <body style="background-color: #333; color: white; font-family: sans-serif; text-align: center; padding: 50px;">
            <h1>Olá, Turma de ADS!</h1>
            <p>O servidor não serve apenas JSON, ele também pode renderizar páginas inteiras!</p>
        </body>
        </html>
    `;
    res.send(paginaHtml);
});

const livros = []


/*

    ---Criar API de ALUNOS---
    Listar os Alunos
    Buscar um Livro Específico pelo ID (retornando 404 se não existir).
    Cadastrar um novo livro (retornando 201).
    Atualizar todos os dados de um livro.
    Atualizar apenas o gênero ou o título do Livro.
    Remover um Livro do acerto (retornando 204).

*/

app.get('/livros', (req, res) => {
    const { id, titulo, autor, ano, genero } = req.query;

    if (id || titulo || autor || ano || genero) {
        const livrosFiltrados = livros.filter(livro => {
            if (autor && typeof autor === 'string' && !livro.autor.toLowerCase().includes(autor.toLowerCase())) {
                return false;
            }
            if (titulo && typeof titulo === 'string' && !livro.titulo.toLowerCase().includes(titulo.toLowerCase())) {
                return false;
            }
            if (id && livro.id.toString() !== id.toString()) {
                return false;
            }
            return true;
        });
        return res.json(livrosFiltrados);
    }

    res.json(livros);
});

app.get('/livros/:id', (req, res) => {
    const id = Number((req.params.id));
    const livro = livros.find(livro => livro.id === id);

    if(!livro){
        //404 not found
        return res.status(404).json({erro:"Aluno não encontrado."});
    }
    res.json(livro);
});

app.post('/livros', (req, res) =>{
    const {id, titulo, autor, ano, genero} = req.body;

    if(!id || !titulo || !autor){
        return res.status(400).json({
            erro: "id, titulo e autor sao obrigatorios"
        });
    }

    const novoLivro = new Livro(proximoId++, titulo, autor, ano, genero);
    livros.push(novoLivro);

    //201 criado com success

    res.status(201).json(novoLivro);
});

//Route params
// put 
app.put('/livros/:id',(req, res) =>{
    const id = Number(req.params.id);
    const index = livros.findIndex(livro => livro.id === id);
    
    if(index < 0){
        return res.status(404).json({erro: "Livro nao encontrado."});
    }

    const {titulo, autor, ano, genero } = req.body;

    if(!titulo || !autor) {
        return res.status(404).json({
            erro: "Titulo e autor precisam ser inseridos dados"
        });
    }

    //substituir todo o objeto mantendo o ID

    Object.assign(livros[index],{
        titulo, autor, ano, genero
    });
    res.status(200).json(livros[index]);
});

app.patch('/livros/:id', (req, res) => {
    const id = Number(req.params.id);
    const index = livros.findIndex(livro => livro.id === id);

    if (index < 0){
        //not found
        return res.status(404).json({erro:"Livro not found 404 bob"});
    }

    const {titulo, autor, ano, genero} = req.body;
    if(!titulo && !autor && !ano && !genero) {
        return res.status(400).json({
            erro: "Informe algum campo para atualizar"
        });
        return 0;
    }

    if (titulo) livros[index].titulo = titulo;
    if (autor) livros[index].autor = autor;
    if (ano) livros[index].ano = ano;
    if (genero) livros[index].genero = genero;

    res.status(200).json(livros[index]);
});

app.delete('/livros/:id', (req, res) =>{
    const id = Number(req.params.id);
    const index = livros.findIndex(livro => livro.id === id);

    if (index > 0 ){
        livros.splice(index, 1);
    }

    res.status(204).send();
});

app.listen(PORT, () => console.log('Servidor rodando na porta 3000 acesse: localhost:3000'));

class Livro{
    constructor(id, titulo, autor,ano, genero) {
        this.id = id;
        this.titulo = titulo;
        this.autor = autor;
        this.ano = ano;
        this.genero = genero;
        this.dataCadastroLivro = new Date().toISOString();
    }
}