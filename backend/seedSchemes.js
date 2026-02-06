require('dotenv').config();
const mongoose = require('mongoose');
const Scheme = require('./models/Scheme');

const schemes = [
    {
        title: "PM-KISAN (Pradhan Mantri Kisan Samman Nidhi)",
        description: "An initiative by the government of India in which all farmers will get up to ₹6,000 per year as minimum income support.",
        scheme_type: "Central",
        state: null,
        applicable_user_types: ["Farmer"],
        applicable_crops: ["All"],
        farm_size_criteria: ["Small and Marginal Farmers"],
        income_limit: null,
        eligibility_details: "Small and marginal farmers with landholdings up to 2 hectares."
    },
    {
        title: "Pradhan Mantri Fasal Bima Yojana (PMFBY)",
        description: "Government-sponsored crop insurance scheme that integrates multiple stakeholders.",
        scheme_type: "Central",
        state: null,
        applicable_user_types: ["Farmer"],
        applicable_crops: ["Food crops", "Oilseeds", "Annual Commercial/Horticultural crops"],
        farm_size_criteria: ["All"],
        income_limit: null,
        eligibility_details: "All farmers including sharecroppers and tenant farmers growing the notified crops in the notified areas."
    },
    {
        title: "Kisan Credit Card (KCC)",
        description: "Provides farmers with timely access to credit for their cultivation and other needs.",
        scheme_type: "Central",
        state: null,
        applicable_user_types: ["Farmer", "Owner Cultivators", "Tenant Farmers", "Oral Lessees", "Sharecroppers"],
        applicable_crops: ["All"],
        farm_size_criteria: ["All"],
        income_limit: null,
        eligibility_details: "Individuals, joint borrowers who are owner cultivators; Tenant farmers, oral lessees & sharecroppers; SHGs or Joint Liability Groups of farmers."
    }
];

const seedDB = async () => {
    try {
        const mongoURI = process.env.MONGO_URI || "your_mongodb_uri_here";
        await mongoose.connect(mongoURI);
        console.log("MongoDB Connected for Seeding");

        await Scheme.deleteMany({});
        await Scheme.insertMany(schemes);

        console.log("Schemes seeded successfully!");
        process.exit();
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
};

seedDB();
