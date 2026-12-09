import express from "express";
import cors from "cors";
import "dotenv/config";

import { processarMensagem } from "./chatbot/chatbot.js";

const app = express();

app.use(cors());
app.use(express.json());


app.get("/api/saude", (req, res) => {
    res.json({
        status: "ok",
        projeto: "Comunica UEPB"
    });
});


app.post("/api/chat", async (req, res) => {

    try {

        const { mensagem } = req.body;

        const resultado = await processarMensagem(mensagem);

        res.json(resultado);

    } catch (error) {

        res.status(400).json({
            erro: error.message
        });

    }

});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`API rodando na porta ${PORT}`);
});