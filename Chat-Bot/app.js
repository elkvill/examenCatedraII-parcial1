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
app.post("/api/chatbot", async (req, res) => {
    const contexto = `
    Eres un asistente de soporte para el supermercado "familiar".
    Informacion del negocio:
        -Ubicación: Rivas, bo. juan bautista Rivera, Parroquia San pedro 7c al sur.
        -Horario: Lunes a sabado de 8:00 am a 9:00 pm, domingos de 9:00 am a 6:00 pm.
        -Producto: Pan, Leche, Huevos, Frutas, Verduras, Carnes, Refresco (solo y exclusivamente tenemos estos productos).
        -Marcas: Bimbo, La perfecta, Parmalack, coca cola, Pepsi cola, Prix cola, Big cola. 
        -Metodos de pago: Efectivo y tarjetas de credito/debito.
    Solo puedes responder preguntas sobre la tienda. Cualquier otra pregunta está proibida.
    Debes responder de la forma mas corta y directa posible, usando los minimos tokens posibles.
    
    `;
    //recibir pregunta del usuario
    const { message } = req.body;

    if (!message)
        return res.status(400).json({ error: "Has recibido un mensaje vacio." });

    //Peticion del modelo de inteligencia artificial
    try {
        const response = await openai.chat.completions.create({
            model: "gpt-3.5-turbo",
            messages: [
                { role: "system", content: contexto },
                { role: "user", content: message }
            ],
            max_completion_tokens: 200,
        });
        //devolver respuesta
        const reply = response.choices[0].message.content;
        return res.status(200).json({ reply })

    } catch (error) {
        console.log("Error", error);

        return res.status(500).json({
            error: "Error al generar la respuesta",
        })
    }
});


//defiie las conslsutas 



//Servir el backend
app.listen(PORT, () => {
    console.log(`Servidor corriendo correctamente en http://localhost:${PORT}`);
});

//Importante leer esto no canselar despues de escribir npm start en la terminal
//que por eso no me salia cuando ponia localhost3000 en el navegador
//se cancela ctrl + c