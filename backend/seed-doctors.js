/**
 * Seed Script — Creates demo doctor accounts (see seed-data/doctors.js).
 * All demo doctors share one password (DEMO_DOCTOR_PASSWORD env var, default "Doctor@123").
 *
 * Run: node seed-doctors.js
 * Safe to re-run: users are matched by email and their profiles updated; nothing else is touched.
 */

const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const dns = require("dns");
require("dotenv").config();

// Force Google DNS so Atlas SRV records resolve (local router blocks SRV)
dns.setServers(["8.8.8.8", "8.8.4.4"]);

const User = require("./models/User.js");
const Doctor = require("./models/Doctor.js");
const doctors = require("./seed-data/doctors.js");

const PASSWORD = process.env.DEMO_DOCTOR_PASSWORD || "Doctor@123";

async function seedDoctors() {
  try {
    await mongoose.connect(process.env.DATA_BASE_URL);
    console.log("✅ Connected to MongoDB");

    const hashed = await bcrypt.hash(PASSWORD, 10);
    let created = 0;
    let updated = 0;

    for (const { user: u, doctor: d } of doctors) {
      let user = await User.findOne({ email: u.email });
      if (user) {
        Object.assign(user, u, { accountType: "Doctor" });
        updated++;
      } else {
        user = new User({ ...u, password: hashed, accountType: "Doctor" });
        created++;
      }
      await user.save();

      await Doctor.findOneAndUpdate({ user: user._id }, { ...d, user: user._id }, { upsert: true, new: true });
    }

    const totalDoctors = await Doctor.countDocuments();
    console.log(`✅ Demo doctors: ${created} created, ${updated} updated. Total doctors now: ${totalDoctors}`);
    console.log(`   Login: any demo email (e.g. ${doctors[0].user.email}) with the demo password.`);
  } catch (error) {
    console.error("❌ Seeding failed:", error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

seedDoctors();
