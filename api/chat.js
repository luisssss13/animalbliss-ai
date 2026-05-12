export default async function handler(req, res) {

    if (req.method !== "POST") {
        return res.status(200).json({ error: "Método no permitido" });
    }

    try {

        const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
            method: "POST",
            headers: {
                "Authorization": `Bearer ${process.env.OPENROUTER_API_KEY}`,
                "Content-Type": "application/json",
                "HTTP-Referer": "https://animalbliss.infinityfree.me",
                "X-Title": "AnimalBliss"
            },
            body: JSON.stringify({
                model: "openai/gpt-3.5-turbo",
                messages: [
                    {
                        role: "system",
                        content: "Eres un asistente experto en mascotas para AnimalBliss."
                    },
                    {
                        role: "user",
                        content: req.body.message
                    }
                ]
            })
        });

        const data = await response.json();

        res.status(200).json({
            reply: data.choices?.[0]?.message?.content || "Sin respuesta"
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            reply: "Error al conectar con IA"
        });
    }
}