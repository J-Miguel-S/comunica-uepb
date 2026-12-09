export async function enviarMensagemIA(mensagem, prompt) {

    console.log("Mensagem recebida pelo serviço:", mensagem);
    console.log("Prompt carregado:", prompt);

  
    return {
        resposta: `Olá! Recebi sua mensagem: "${mensagem}". 
        O serviço do chatbot está funcionando corretamente!`
    };

}