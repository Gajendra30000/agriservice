const mongoose = require('mongoose');

const schemeSchema = new mongoose.Schema({
    title: { type: String, required: true },
    description: { type: String, required: true },
    scheme_type: { type: String, required: true }, // e.g., 'Central', 'State'
    state: { type: String, default: null }, // null for Central
    applicable_user_types: [{ type: String }], // e.g., ['Farmer', 'Landless Laborer']
    applicable_crops: [{ type: String }],
    farm_size_criteria: [{ type: String }],
    income_limit: { type: Number, default: null },
    min_age: { type: Number, default: null },
    max_age: { type: Number, default: null },
    eligibility_details: { type: String },
    is_active: { type: Boolean, default: true },
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Scheme', schemeSchema);
