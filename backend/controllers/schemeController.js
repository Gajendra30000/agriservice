const Scheme = require('../models/Scheme');
const Groq = require('groq-sdk');

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

// Get schemes with optional filters
exports.getSchemes = async (req, res) => {
    try {
        const { state, type } = req.query;
        
        // Try to get schemes from database first
        let filter = { is_active: true };
        if (state) filter.$or = [{ state: state }, { state: null }];
        if (type) filter.scheme_type = type;

        let schemes = await Scheme.find(filter);
        
        // If no schemes in database, generate using AI
        if (schemes.length === 0) {
            const prompt = `Generate a list of 8-10 real Indian government agricultural schemes for ${state || 'India'}.
            
            Include both Central and State schemes like PM-KISAN, PMFBY, Soil Health Card, etc.
            
            Return STRICT JSON array (no markdown):
            [
              {
                "title": "Scheme Name",
                "description": "Detailed description of the scheme (2-3 sentences)",
                "scheme_type": "Central or State",
                "state": "${state || null}",
                "eligibility_details": "Who can apply and requirements",
                "benefits": "What benefits farmers get"
              }
            ]`;

            const completion = await groq.chat.completions.create({
                messages: [
                    {
                        role: "system",
                        content: "You are an expert on Indian agricultural government schemes. Generate accurate, real scheme information. Always respond with valid JSON only."
                    },
                    {
                        role: "user",
                        content: prompt
                    }
                ],
                model: "llama-3.3-70b-versatile",
                temperature: 0.3,
                max_tokens: 3000,
            });

            let responseText = completion.choices[0]?.message?.content || "[]";
            responseText = responseText.replace(/```json/g, "").replace(/```/g, "").trim();
            
            const start = responseText.indexOf("[");
            const end = responseText.lastIndexOf("]");
            const jsonString = responseText.substring(start, end + 1);
            
            schemes = JSON.parse(jsonString);
        }
        
        res.json(schemes);
    } catch (err) {
        console.error('Scheme fetch error:', err);
        res.status(500).json({ msg: err.message });
    }
};

// Check scheme eligibility for farmer profile
exports.checkEligibility = async (req, res) => {
    try {
        const { profile } = req.body;
        if (!profile) {
            return res.status(400).json({ msg: 'Profile data is required' });
        }

        const schemes = await Scheme.find({ is_active: true });

        if (schemes.length === 0) {
            return res.status(404).json({ msg: 'No schemes available' });
        }

        const prompt = `
      Compare this farmer profile: ${JSON.stringify(profile)}
      With these schemes: ${JSON.stringify(schemes.slice(0, 10))}
      Identify eligible ones and why in JSON format (return ONLY valid JSON, no markdown):
      [ { "schemeId": "string", "schemeName": "string", "reason": "string", "status": "Eligible/Partial/Not Eligible" } ]
    `;

        const completion = await groq.chat.completions.create({
            messages: [
                {
                    role: "system",
                    content: "You are an agricultural scheme eligibility expert. Always respond with valid JSON array only, no markdown."
                },
                {
                    role: "user",
                    content: prompt
                }
            ],
            model: "llama-3.3-70b-versatile",
            temperature: 0.5,
            max_tokens: 2048,
        });

        let responseText = completion.choices[0]?.message?.content || "[]";
        responseText = responseText.replace(/```json/g, "").replace(/```/g, "").trim();
        
        const start = responseText.indexOf("[");
        const end = responseText.lastIndexOf("]");
        const jsonString = responseText.substring(start, end + 1);
        
        const analysis = JSON.parse(jsonString);

        res.json(analysis);
    } catch (err) {
        console.error("Scheme Check Error:", err);
        res.status(500).json({ msg: 'Eligibility check failed: ' + err.message });
    }
};
