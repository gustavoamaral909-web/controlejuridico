const db = require('../database/db');
const bcrypt = require('bcrypt');


exports.register = async (req, res) => {
  const { email, password } = req.body;

  const hash = await bcrypt.hash(password, 10);

  db.run(
    "INSERT INTO users (email, password) VALUES (?, ?)",
    [email, hash],
    function (err) {
      if (err) return res.status(400).send("Usuário já existe");
      res.send("Usuário criado!");
    }
  );
};


exports.login = (req, res) => {
  const { email, password } = req.body;

  db.get(
    "SELECT * FROM users WHERE email = ?",
    [email],
    async (err, user) => {
      if (!user) return res.status(404).send("Usuário não encontrado");

      const match = await bcrypt.compare(password, user.password);

      if (!match) return res.status(401).send("Senha incorreta");

      req.session.userId = user.id;

      res.send("Logado!");
    }
  );
};


exports.check = (req, res) => {
  if (req.session.userId) {
    res.send("ok");
  } else {
    res.status(401).send("não autorizado");
  }
};


exports.logout = (req, res) => {
  req.session.destroy();
  res.send("Logout");
};