/**
 * Seed Script — Populates the `diseases` collection used by the Herb Browser
 * and Medicine Store (GET /api/v1/user/medicines and /all-medicines).
 * Run: node seed-diseases.js
 * Safe to re-run: each disease is upserted by name.
 */

const mongoose = require("mongoose");
const dns = require("dns");
require("dotenv").config();

// Force Google DNS so Atlas SRV records resolve (local router blocks SRV)
dns.setServers(["8.8.8.8", "8.8.4.4"]);

const Disease = require("./models/Disease.js");

const diseases = [
  {
    disease: "Common Cold",
    Allopathic: ["Paracetamol", "Cetirizine", "Phenylephrine", "Saline Nasal Spray"],
    Ayurvedic: ["Tulsi", "Sitopaladi Churna", "Trikatu", "Mulethi (Licorice)", "Giloy"],
  },
  {
    disease: "Fever",
    Allopathic: ["Paracetamol", "Ibuprofen"],
    Ayurvedic: ["Giloy (Guduchi)", "Sudarshan Ghan Vati", "Tulsi", "Neem"],
  },
  {
    disease: "Infection",
    Allopathic: ["Amoxicillin", "Azithromycin", "Ciprofloxacin"],
    Ayurvedic: ["Neem", "Haldi (Turmeric)", "Giloy", "Kanchnar Guggulu"],
  },
  {
    disease: "Diabetes",
    Allopathic: ["Metformin", "Glimepiride", "Sitagliptin", "Insulin"],
    Ayurvedic: ["Gudmar (Gymnema)", "Jamun Seed Powder", "Karela (Bitter Gourd)", "Methi (Fenugreek)", "Vijaysar"],
  },
  {
    disease: "Dengue",
    Allopathic: ["Paracetamol", "Oral Rehydration Salts"],
    Ayurvedic: ["Papaya Leaf Extract", "Giloy (Guduchi)", "Tulsi"],
  },
  {
    disease: "Chicken Pox",
    Allopathic: ["Acyclovir", "Calamine Lotion", "Paracetamol"],
    Ayurvedic: ["Neem", "Haldi (Turmeric)", "Sandalwood Paste"],
  },
  {
    disease: "Jaundice",
    Allopathic: ["Ursodeoxycholic Acid", "Vitamin K", "Intravenous Fluids"],
    Ayurvedic: ["Bhumi Amla", "Kutki", "Punarnava", "Arogyavardhini Vati"],
  },
  {
    disease: "Migraine",
    Allopathic: ["Sumatriptan", "Naproxen", "Propranolol"],
    Ayurvedic: ["Brahmi", "Shirashooladi Vajra Ras", "Pathyadi Kwath", "Ginger"],
  },
  {
    disease: "Hypertension",
    Allopathic: ["Amlodipine", "Losartan", "Telmisartan", "Hydrochlorothiazide"],
    Ayurvedic: ["Arjuna", "Sarpagandha", "Ashwagandha", "Garlic"],
  },
  {
    disease: "Acidity",
    Allopathic: ["Pantoprazole", "Omeprazole", "Ranitidine", "Antacid Gel"],
    Ayurvedic: ["Avipattikar Churna", "Amla", "Mulethi (Licorice)", "Kamdudha Ras"],
  },
  {
    disease: "Arthritis",
    Allopathic: ["Diclofenac", "Methotrexate", "Ibuprofen"],
    Ayurvedic: ["Shallaki (Boswellia)", "Yograj Guggulu", "Ashwagandha", "Haldi (Turmeric)"],
  },
  {
    disease: "Asthma",
    Allopathic: ["Salbutamol Inhaler", "Budesonide Inhaler", "Montelukast"],
    Ayurvedic: ["Vasaka (Adulsa)", "Kantakari", "Pushkarmool", "Sitopaladi Churna"],
  },
  {
    disease: "Insomnia",
    Allopathic: ["Melatonin", "Zolpidem"],
    Ayurvedic: ["Ashwagandha", "Brahmi", "Jatamansi", "Tagar"],
  },
  {
    disease: "Constipation",
    Allopathic: ["Lactulose", "Isabgol (Psyllium)", "Bisacodyl"],
    Ayurvedic: ["Triphala", "Haritaki", "Isabgol"],
  },
  {
    disease: "Anxiety",
    Allopathic: ["Sertraline", "Escitalopram"],
    Ayurvedic: ["Ashwagandha", "Brahmi", "Shankhpushpi", "Jatamansi"],
  },
];

async function seedDiseases() {
  try {
    await mongoose.connect(process.env.DATA_BASE_URL);
    console.log("✅ Connected to MongoDB");

    for (const d of diseases) {
      await Disease.updateOne({ disease: d.disease }, { $set: d }, { upsert: true });
    }

    const total = await Disease.countDocuments();
    console.log(`✅ Seeded ${diseases.length} diseases (collection now has ${total})`);
  } catch (error) {
    console.error("❌ Seeding failed:", error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

seedDiseases();
