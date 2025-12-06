import OpenAI from "openai";

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY
});

export default async function handler(req, res) {
    try {
        const { text } = req.body;

        const response = await openai.responses.create({
            model: "gpt-4o-mini",
            input: `Traduza para português do Brasil:\n\n${text}`
        });

        res.status(200).json({
            translated: response.output_text
        });

    } catch (error) {
        console.log(error);
        res.status(500).json({ error: "Erro na tradução" });
    }
}
