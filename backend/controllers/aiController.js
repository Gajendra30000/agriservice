const Groq = require("groq-sdk");

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

// Get crop recommendations based on soil data
exports.getCropRecommendations = async (req, res) => {
    try {
        const { nitrogen, phosphorus, potassium, ph, rainfall, location } = req.body;

        const prompt = `
You are an agricultural expert AI. Based on the following soil and environmental data, recommend the best crops to grow.

Soil Data:
- Nitrogen (N): ${nitrogen} mg/kg
- Phosphorus (P): ${phosphorus} mg/kg
- Potassium (K): ${potassium} mg/kg
- pH Level: ${ph}
- Average Rainfall: ${rainfall} mm
- Location: ${location}

Provide recommendations in this exact JSON array format (no markdown):
[
  {
    "crop": "crop name",
    "confidence": "percentage",
    "reason": "why this crop is suitable",
    "expected_yield": "yield estimate",
    "market_price": "approximate price range"
  }
]

Recommend 5-6 crops that would thrive in these conditions.
`;

        const result = await groq.chat.completions.create({
            messages: [
                {
                    role: "system",
                    content: "You are an expert agricultural consultant specializing in crop recommendations based on soil analysis."
                },
                {
                    role: "user",
                    content: prompt
                }
            ],
            model: "llama-3.3-70b-versatile",
            temperature: 0.5,
            max_tokens: 3000,
        });

        let recommendations = result.choices[0]?.message?.content || "[]";
        
        // Clean markdown formatting
        recommendations = recommendations.replace(/```json/g, "").replace(/```/g, "").trim();
        
        // Extract JSON array
        const start = recommendations.indexOf("[");
        const end = recommendations.lastIndexOf("]");
        const jsonStr = recommendations.substring(start, end + 1);
        
        const crops = JSON.parse(jsonStr);

        res.json({ recommendations: crops });
    } catch (err) {
        console.error('Crop recommendation error:', err);
        res.status(500).json({ msg: err.message });
    }
};
