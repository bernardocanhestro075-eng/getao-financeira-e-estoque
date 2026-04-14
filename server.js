require("dotenv").config();
const express = require("express");

const app = express();
app.use(express.json());

const PORT = process.env.PORT || 3000;

// rota de teste
app.get("/", (_req, res) => {
  res.send(`ERP OK 🚀 - ${process.env.APP_NAME || "App"}`);
});

// endpoint principal
app.post("/api/vendas", (req, res) => {
  console.log("Venda recebida:", req.body);

  const preco = Number(req.body.preco) || 0;
  const custo = Number(req.body.custo) || 0;
  const lucro = preco - custo;

  res.json({ ok: true, lucro });
});

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});
