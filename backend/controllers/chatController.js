const Groq = require('groq-sdk');

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

// General farming chatbot using Groq AI
exports.sendMessage = async (req, res) => {
    try {
        const { message } = req.body;
        if (!message || message.trim() === '') {
            return res.status(400).json({ msg: 'Message is required' });
        }

        const completion = await groq.chat.completions.create({
            messages: [
                {
                    role: "system",
                    content: "You are Agrobot, an AI farming assistant specialized in Indian agriculture. Provide helpful, practical advice to farmers."
                },
                {
                    role: "user",
                    content: message
                }
            ],
            model: "llama-3.3-70b-versatile",
            temperature: 0.7,
            max_tokens: 1024,
        });

        const responseText = completion.choices[0]?.message?.content || "Sorry, I couldn't generate a response.";
        res.json({ reply: responseText });
    } catch (err) {
        console.error('Groq API Error:', err);
        res.status(500).json({ msg: 'Chat service error: ' + err.message });
    }
};
