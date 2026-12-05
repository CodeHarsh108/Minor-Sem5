/**
 * Seed Script — Populates the `diseases` collection used by the Herb Browser
 * and Medicine Store (GET /api/v1/user/medicines and /all-medicines).
 * Data lives in seed-data/diseases.js.
 *
 * Run: node seed-diseases.js
 * Safe to re-run: each disease is upserted by name; nothing else is deleted.
 */

const mongoose = require("mongoose");
const dns = require("dns");
require("dotenv").config();

// Force Google DNS so Atlas SRV records resolve (local router blocks SRV)
dns.setServers(["8.8.8.8", "8.8.4.4"]);

const Disease = require("./models/Disease.js");
const diseases = require("./seed-data/diseases.js");

async function seedDiseases() {
  try {
    // Guard against duplicate names in the dataset
    const names = diseases.map((d) => d.disease.toLowerCase());
    const dupes = names.filter((n, i) => names.indexOf(n) !== i);
    if (dupes.length) throw new Error(`Duplicate disease names in dataset: ${dupes.join(", ")}`);

    await mongoose.connect(process.env.DATA_BASE_URL);
    console.log("✅ Connected to MongoDB");

    const result = await Disease.bulkWrite(
      diseases.map((d) => ({
        updateOne: { filter: { disease: d.disease }, update: { $set: d }, upsert: true },
      }))
    );

    const total = await Disease.countDocuments();
    const remedies = diseases.reduce((n, d) => n + d.Allopathic.length + d.Ayurvedic.length, 0);
    console.log(
      `✅ ${diseases.length} diseases (${result.upsertedCount} new, ${result.modifiedCount} updated), ` +
        `${remedies} remedy entries. Collection now has ${total} diseases.`
    );
  } catch (error) {
    console.error("❌ Seeding failed:", error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

seedDiseases();
