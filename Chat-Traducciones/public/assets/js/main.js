document.addEventListener("DOMContentLoaded", () => {
    let translateButton = document.querySelector("#translateButton");
    translateButton.addEventListener("click", async () => {
        let inputText = document.querySelector("#inputText");

        //obtener el valor que desea traducir
        const texto = document.querySelector("#inputText").value.trim();
        //lenguaje de destino
        const targetLang = document.querySelector("#targetLang").value;

        if (!texto) return false;

        //meter el mensaje del usuario a la caja de mensajes
        const userMessage = document.createElement("div");
        userMessage.className = "chat-message chat-message-user";
        userMessage.textContent = texto;

        const messageContainer = document.querySelector(".chat-messages");
        messageContainer.appendChild(userMessage);
        messageContainer.scrollTop = messageContainer.scrollHeight;

        //Peticion ajax al backend
        try {
            const response = await fetch("/api/traducir", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    texto,
                    targetLang
                }),
            });
            const data = await response.json();

            //agregar el mensaje de la IA al chat
            const botMessage = document.createElement("div");
            botMessage.className = "chat-message chat-message-bot";
            botMessage.textContent = data.traslatedText;

            messageContainer.appendChild(botMessage);
            messageContainer.scrollTop = messageContainer.scrollHeight;
            // alert(data.traslatedText);

        } catch (error) {
            console.log("Error", error);
        }

        //Limpiar la cja de texto o el input
        inputText.value = "";
    });
});