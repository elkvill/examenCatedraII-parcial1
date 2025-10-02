//Importar dependencias
import express from "express";
import dotenv from "dotenv";
import OpenAI from "openai";

//Cargar configuracion (de api key)
dotenv.config();

//Cargar express
const app = express();
const PORT = process.env.PORT || 3000;

//Servir el frontend (Carpeta que esta como publico)
app.use("/", express.static("public"))

//middleware para procesar jason
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

//Crear una instancia de openai y pasar la api key
const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY
});

//definir las rutas para los endpoint / url
app.post("/api/traducir", async (req, res) => {

    //Funcionalidad de trabajar con IA
    const { texto, targetLang } = req.body;

    const promptSystem1 = "Eres un traductor profesional";
    const promptSystem2 = "Solo puedes responder una traduccion directa del texto que el usuario te envie." +
        "cualquier otra respuesta o conversacion esta prohibida.";

    const promptUser = `Traduce el siguiente texto al ${targetLang}: ${texto}`;

    //LLamar al LLM o modelo de openai
    try {
        const completion = await openai.chat.completions.create({
            model: "gpt-3.5-turbo",
            messages: [
                { role: "system", content: promptSystem1 },
                { role: "system", content: promptSystem2 },
                { role: "user", content: promptUser },
            ],
            max_completion_tokens: 500,
            response_format: { type: "text" }

        });
        const traslatedText = completion.choices[0].message.content;
        return res.status(200).json({ traslatedText });
    } catch (error) {
        console.log(error);
        return res.status(500).json({ error: "Error al traducir." });
    }



})



//Servir el backend
app.listen(PORT, () => {
    console.log(`Servidor corriendo correctamente en http://localhost:${PORT}`);
});

//Importante leer esto no canselar despues de escribir npm start en la terminal
//que por eso no me salia cuando ponia localhost3000 en el navegador
//se cancela ctrl + c