document.addEventListener("DOMContentLoaded", () => {
    const sendbuttom = document.querySelector("#sendButton");
    const inputText = document.querySelector("#inputText");


    //Permitir enviar con la tecla enter
    inputText.addEventListener("keydown", (event) => {
        if (event.key === "Enter" && !event.shifthey) {
            event.preventDefault();
            sendbuttom.click();
        }
    })
    sendbuttom.addEventListener('click', async () => {
        //sacar el valor del input (pregunta)
        const myMessage = inputText.value.trim();

        if (!myMessage) return false;

        //crear y mostrar mensaje del usuario
        const userMessage = document.createElement("div");
        userMessage.className = "chat-message chat-message-user";
        userMessage.textContent = "Yo:" + myMessage;

        const messageContainer = document.querySelector(".chat-messages");
        messageContainer.appendChild(userMessage);
        messageContainer.scrollTop = messageContainer.scrollHeight;


        //Limpiar input
        inputText.value = "";
        inputText.focus();

        //peticion del backend para que no se responda la IA

        try {
            const response = await fetch("/api/chatbot", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    message: myMessage,
                }),
            });

            //crear y mostrar el mensage del bot
            const data = await response.json();

            const botMessage = document.createElement("div")
            botMessage.className = "chat-message chat-message-bot"
            botMessage.textContent = "Carmen " + data.reply;

            messageContainer.appendChild(botMessage);
            messageContainer.scrollTop = messageContainer.scrollHeight;
        }
        catch (error) {
            console.log("Error", error);
        }
    });







});