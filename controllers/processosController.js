const db = require('../database/db');


exports.criarProcesso = (req, res) => {
  const { titulo, prazo } = req.body;
  const userId = req.session.userId;

  db.run(
    "INSERT INTO processos (titulo, prazo, user_id) VALUES (?, ?, ?)",
    [titulo, prazo, userId],
    function (err) {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ id: this.lastID, titulo, prazo });
    }
  );
};


exports.listarProcessos = (req, res) => {
  const userId = req.session.userId;

  db.all(
    "SELECT * FROM processos WHERE user_id = ?",
    [userId],
    (err, rows) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json(rows);
    }
  );
};


exports.deletarProcesso = (req, res) => {
  const { id } = req.params;

  db.run("DELETE FROM processos WHERE id = ?", [id], function (err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: "Deletado" });
  });
};