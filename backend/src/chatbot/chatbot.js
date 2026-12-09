import { promptSistema } from "./prompt.js";
import { enviarMensagemIA } from "./services.js";

export async function processarMensagem(mensagem) {

    if (!mensagem || typeof mensagem !== "string") {
        throw new Error("Mensagem inválida.");
    }

    const resposta = await enviarMensagemIA(
        mensagem,
        promptSistema
    );

    return resposta;
}