const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (req, res) => res.render('index', { titulo: 'Início' }));
app.get('/sobre', (req, res) => res.render('sobre', { titulo: 'Sobre' }));
app.get('/servicos', (req, res) => res.render('servicos', { titulo: 'Serviços' }));
app.get('/contato', (req, res) => res.render('contato', { titulo: 'Contato' }));

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});
