const axios = require('axios');
const Groq = require('groq-sdk');

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

const DATA_GOV_API_KEY = process.env.DATAGOVIN_API_KEY || '';
const DATA_GOV_BASE_URL = 'https://api.data.gov.in/resource/35985678-0d79-46b4-9ed6-6f13308a1d24';

const fetchMarketData = async (filters = {}) => {
    try {
        const params = new URLSearchParams({
            'api-key': DATA_GOV_API_KEY,
            format: 'json',
            offset: filters.offset || 0,
            limit: filters.limit || 100
        });

        if (filters.state) params.append('filters[State]', filters.state);
        if (filters.district) params.append('filters[District]', filters.district);
        if (filters.commodity) params.append('filters[Commodity]', filters.commodity);
        if (filters.arrivalDate) params.append('filters[Arrival_Date]', filters.arrivalDate);

        const url = `${DATA_GOV_BASE_URL}?${params.toString()}`;
        const response = await axios.get(url, { timeout: 30000 });
        return response.data;
    } catch (error) {
        throw new Error(`Market API context: ${error.message}`);
    }
};

// Get current market prices
exports.getCurrentPrices = async (req, res) => {
    try {
        const { state, district, commodity } = req.query;
        if (!state || !commodity) {
            return res.status(400).json({ msg: 'State and commodity are required' });
        }

        // Try to get data from most recent years first
        let data = null;
        const years = [2024, 2023, 2022, 2021, 2020];
        
        for (const year of years) {
            try {
                data = await fetchMarketData({ 
                    state, 
                    district, 
                    commodity,
                    limit: 100 
                });
                
                if (data.records && data.records.length > 0) {
                    const validRecords = data.records
                        .filter(r => r.Arrival_Date && r.Modal_Price)
                        .sort((a, b) => new Date(b.Arrival_Date) - new Date(a.Arrival_Date));
                    
                    if (validRecords.length > 0) {
                        data.records = validRecords;
                        break;
                    }
                }
            } catch (err) {
                console.log(`Failed to fetch data for ${year}:`, err.message);
            }
        }

        if (!data || !data.records || data.records.length === 0) {
            return res.status(404).json({ msg: 'No market data found' });
        }

        const marketPrices = data.records.slice(0, 50).map(record => ({
            market: record.Market,
            district: record.District,
            state: record.State,
            commodity: record.Commodity,
            variety: record.Variety,
            modalPrice: parseFloat(record.Modal_Price),
            date: record.Arrival_Date
        }));

        res.json({ markets: marketPrices });
    } catch (err) {
        res.status(500).json({ msg: err.message });
    }
};

// Predict market prices using AI
exports.predictPrices = async (req, res) => {
    try {
        const { state, commodity } = req.body;
        if (!state || !commodity) {
            return res.status(400).json({ msg: 'State and commodity are required' });
        }

        const data = await fetchMarketData({ state, commodity, limit: 50 });

        if (!data.records || data.records.length === 0) {
            return res.status(404).json({ msg: 'No historical market data found for prediction' });
        }

        const prompt = `
        Analyze this Indian agriculture market data for ${commodity} in ${state}:
        ${JSON.stringify(data.records.slice(0, 20))}
        
        Based on historical trends, provide a 7, 15, and 30-day price prediction in STRICT JSON format (no markdown):
        { "7day": number, "15day": number, "30day": number, "trend": "Rising/Falling/Stable", "advice": "string" }
      `;

        const completion = await groq.chat.completions.create({
            messages: [
                {
                    role: "system",
                    content: "You are an agricultural market analyst. Always respond with valid JSON only, no markdown."
                },
                {
                    role: "user",
                    content: prompt
                }
            ],
            model: "llama-3.3-70b-versatile",
            temperature: 0.5,
            max_tokens: 1024,
        });

        let responseText = completion.choices[0]?.message?.content || "{}";
        responseText = responseText.replace(/```json/g, "").replace(/```/g, "").trim();
        
        const start = responseText.indexOf("{");
        const end = responseText.lastIndexOf("}");
        const jsonString = responseText.substring(start, end + 1);
        
        const prediction = JSON.parse(jsonString);

        res.json(prediction);
    } catch (err) {
        console.error("Prediction Error:", err);
        res.status(500).json({ msg: 'Prediction failed: ' + err.message });
    }
};
