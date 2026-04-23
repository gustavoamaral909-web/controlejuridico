const express = require('express');
const session = require('express-session');

const app = express();

app.use(express.static('public'));
app.use(express.json());

app.use(session({
  secret: 'segredo',
  resave: false,
  saveUninitialized: true
}));

const processosRoutes = require('./routes/processos');
const authRoutes = require('./routes/auth');

app.use('/auth', authRoutes);
app.use('/processos', processosRoutes);

app.listen(3000, () => {
  console.log('Servidor rodando na porta 3000');
});