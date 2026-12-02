import express from "express";
import cors from "cors";
import "dotenv/config";

const app = express();
app.use(cors());
app.use(express.json());

app.get("/api/saude", (req, res) => {
  res.json({ status: "ok", projeto: "Comunica UEPB" });
});

app.post("/api/chat", (req, res) => {
  const { mensagem } = req.body;
  res.json({ resposta: `Você perguntou: ${mensagem}` });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`API rodando na porta ${PORT}`));