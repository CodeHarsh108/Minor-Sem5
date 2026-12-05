/**
 * Demo doctor profiles for the AyurSamhita app.
 * These are FICTIONAL demo accounts (emails @demo.ayursamhita.com, DEMO- license numbers),
 * not real practitioners. Degrees, fees and experience reflect realistic values in India.
 */

const WEEKDAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];
const MON_SAT = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const ALT_DAYS = ["Monday", "Wednesday", "Friday", "Saturday"];
const TUE_SAT = ["Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

// [firstName, lastName, gender, specialization, degrees, certification, experience, fee, days, start, end]
const rows = [
  // ── Ayurveda ────────────────────────────────────────────────────────────────
  ["Arvind", "Sharma", "Male", "Ayurvedic General Medicine (Kayachikitsa)", "BAMS, MD (Ayurveda - Kayachikitsa)", "Registered with NCISM", 18, 600, MON_SAT, "09:00", "14:00"],
  ["Meera", "Kulkarni", "Female", "Panchakarma Therapy", "BAMS, MD (Panchakarma)", "Certified Panchakarma Specialist", 12, 800, TUE_SAT, "10:00", "17:00"],
  ["Rajesh", "Nair", "Male", "Panchakarma Therapy", "BAMS, MD (Panchakarma)", "Kerala Ayurveda Panchakarma Certification", 22, 1000, MON_SAT, "08:00", "13:00"],
  ["Sunita", "Deshpande", "Female", "Ayurvedic Gynaecology (Prasuti Tantra)", "BAMS, MS (Prasuti Tantra & Stri Roga)", "Registered with NCISM", 15, 700, WEEKDAYS, "10:00", "16:00"],
  ["Vivek", "Joshi", "Male", "Ayurvedic Surgery (Shalya Tantra)", "BAMS, MS (Shalya Tantra)", "Kshar Sutra Therapy Specialist", 14, 700, MON_SAT, "09:30", "15:30"],
  ["Ananya", "Iyer", "Female", "Ayurvedic Paediatrics (Kaumarabhritya)", "BAMS, MD (Kaumarabhritya)", "Registered with NCISM", 9, 500, WEEKDAYS, "11:00", "18:00"],
  ["Prakash", "Menon", "Male", "Ayurvedic ENT & Ophthalmology (Shalakya Tantra)", "BAMS, MS (Shalakya Tantra)", "Netra Kriya Kalpa Specialist", 16, 650, ALT_DAYS, "09:00", "13:00"],
  ["Kavita", "Patil", "Female", "Ayurvedic Dermatology", "BAMS, MD (Ayurveda - Kayachikitsa)", "Skin & Hair Ayurveda Certification", 11, 600, TUE_SAT, "10:00", "18:00"],
  ["Sanjay", "Mishra", "Male", "Ayurvedic Psychiatry (Manas Roga)", "BAMS, MD (Kayachikitsa - Manas Roga)", "Yoga & Meditation Therapist", 13, 700, WEEKDAYS, "12:00", "19:00"],
  ["Lakshmi", "Pillai", "Female", "Rasayana & Rejuvenation", "BAMS, MD (Rasayana & Vajikarana)", "Registered with NCISM", 20, 900, MON_SAT, "09:00", "13:00"],
  ["Harish", "Verma", "Male", "Ayurvedic Orthopaedics & Joint Care", "BAMS, MD (Panchakarma)", "Marma Therapy Certification", 17, 750, MON_SAT, "08:30", "14:30"],
  ["Pooja", "Bhatt", "Female", "Ayurvedic Nutrition & Lifestyle", "BAMS, PG Diploma in Ayurvedic Dietetics", "Certified Ayurvedic Dietitian", 7, 450, TUE_SAT, "10:00", "17:00"],
  ["Mahesh", "Rao", "Male", "Ayurvedic General Medicine (Kayachikitsa)", "BAMS", "Registered with NCISM", 25, 500, MON_SAT, "17:00", "21:00"],
  ["Divya", "Saxena", "Female", "Ayurvedic Diabetology", "BAMS, MD (Ayurveda - Kayachikitsa)", "Prameha (Diabetes) Management Certification", 10, 650, WEEKDAYS, "09:00", "15:00"],
  ["Gopal", "Tiwari", "Male", "Ayurvedic Pharmacology (Dravyaguna)", "BAMS, MD (Dravyaguna)", "Medicinal Plant Research Fellow", 19, 600, ALT_DAYS, "10:00", "14:00"],
  ["Shweta", "Agarwal", "Female", "Panchakarma Therapy", "BAMS, MD (Panchakarma)", "Registered with NCISM", 8, 700, MON_SAT, "09:00", "17:00"],
  ["Nitin", "Gokhale", "Male", "Ayurvedic Cardiology & Lifestyle Disorders", "BAMS, MD (Kayachikitsa)", "Hridroga Management Certification", 21, 850, WEEKDAYS, "08:00", "12:00"],
  ["Rekha", "Chauhan", "Female", "Ayurvedic Gynaecology (Prasuti Tantra)", "BAMS, MS (Prasuti Tantra & Stri Roga)", "Garbha Sanskar Practitioner", 12, 700, TUE_SAT, "11:00", "17:00"],

  // ── Homeopathy / Naturopathy / Unani ────────────────────────────────────────
  ["Farhan", "Qureshi", "Male", "Unani Medicine", "BUMS, MD (Moalajat)", "Registered with NCISM", 14, 500, MON_SAT, "10:00", "18:00"],
  ["Neha", "Kapoor", "Female", "Homeopathy", "BHMS, MD (Homoeopathy)", "Registered with NCH", 10, 400, MON_SAT, "10:00", "19:00"],
  ["Rohit", "Bansal", "Male", "Homeopathy", "BHMS", "Registered with NCH", 6, 350, TUE_SAT, "16:00", "21:00"],
  ["Anjali", "Rawat", "Female", "Naturopathy & Yoga", "BNYS", "Certified Yoga Therapist", 9, 500, MON_SAT, "07:00", "12:00"],

  // ── Modern medicine ─────────────────────────────────────────────────────────
  ["Amit", "Khanna", "Male", "General Medicine", "MBBS, MD (General Medicine)", "Registered with NMC", 16, 700, MON_SAT, "09:00", "14:00"],
  ["Priya", "Reddy", "Female", "Family Medicine", "MBBS, DNB (Family Medicine)", "Registered with NMC", 8, 500, WEEKDAYS, "10:00", "18:00"],
  ["Suresh", "Gupta", "Male", "Cardiology", "MBBS, MD (Medicine), DM (Cardiology)", "Fellow, Cardiological Society of India", 22, 1500, WEEKDAYS, "10:00", "15:00"],
  ["Neelam", "Arora", "Female", "Dermatology", "MBBS, MD (Dermatology, Venereology & Leprosy)", "Registered with NMC", 12, 900, TUE_SAT, "11:00", "18:00"],
  ["Karthik", "Subramanian", "Male", "Paediatrics", "MBBS, MD (Paediatrics)", "Member, Indian Academy of Pediatrics", 14, 800, MON_SAT, "09:00", "13:00"],
  ["Ritu", "Malhotra", "Female", "Obstetrics & Gynaecology", "MBBS, MS (Obstetrics & Gynaecology)", "Member, FOGSI", 17, 1000, MON_SAT, "10:00", "16:00"],
  ["Deepak", "Chopra", "Male", "Orthopaedics", "MBBS, MS (Orthopaedics)", "Joint Replacement Fellowship", 19, 1100, WEEKDAYS, "09:00", "14:00"],
  ["Sneha", "Banerjee", "Female", "Psychiatry", "MBBS, MD (Psychiatry)", "Member, Indian Psychiatric Society", 10, 1200, WEEKDAYS, "12:00", "19:00"],
  ["Vikram", "Singh", "Male", "Endocrinology", "MBBS, MD (Medicine), DM (Endocrinology)", "Diabetes & Thyroid Specialist", 15, 1300, TUE_SAT, "10:00", "16:00"],
  ["Aisha", "Khan", "Female", "ENT (Otorhinolaryngology)", "MBBS, MS (ENT)", "Registered with NMC", 11, 800, MON_SAT, "10:00", "17:00"],
  ["Manoj", "Pandey", "Male", "Gastroenterology", "MBBS, MD (Medicine), DM (Gastroenterology)", "Therapeutic Endoscopy Fellowship", 18, 1400, WEEKDAYS, "09:00", "13:00"],
  ["Shalini", "Das", "Female", "Neurology", "MBBS, MD (Medicine), DM (Neurology)", "Member, Indian Academy of Neurology", 13, 1500, WEEKDAYS, "11:00", "17:00"],
  ["Rahul", "Mehta", "Male", "Pulmonology", "MBBS, MD (Respiratory Medicine)", "Sleep Medicine Certification", 12, 1000, MON_SAT, "09:00", "15:00"],
  ["Geeta", "Yadav", "Female", "Ophthalmology", "MBBS, MS (Ophthalmology)", "Cataract & Refractive Surgery Fellowship", 16, 900, TUE_SAT, "09:30", "15:30"],
  ["Arjun", "Krishnan", "Male", "Nephrology", "MBBS, MD (Medicine), DM (Nephrology)", "Member, Indian Society of Nephrology", 14, 1300, WEEKDAYS, "10:00", "14:00"],
  ["Tanvi", "Shah", "Female", "Dietetics & Clinical Nutrition", "MSc (Clinical Nutrition), Registered Dietitian", "Certified Diabetes Educator", 7, 600, MON_SAT, "10:00", "18:00"],
  ["Imran", "Sheikh", "Male", "General Surgery", "MBBS, MS (General Surgery)", "Laparoscopic Surgery Fellowship", 20, 1000, MON_SAT, "08:00", "13:00"],
  ["Kiran", "Bhosale", "Female", "Physiotherapy", "BPT, MPT (Musculoskeletal)", "Registered Physiotherapist", 9, 500, MON_SAT, "08:00", "14:00"],
];

module.exports = rows.map(
  ([firstName, lastName, gender, specialization, degrees, certification, experience, consultantFee, availableDays, start, end], i) => ({
    user: {
      firstName,
      lastName,
      gender,
      email: `${firstName}.${lastName}@demo.ayursamhita.com`.toLowerCase(),
      contactNumber: `00000${String(10001 + i)}`, // deliberately invalid placeholder number
    },
    doctor: {
      medicalLicenseNumber: `DEMO-${String(i + 1).padStart(4, "0")}`,
      specialization,
      degrees,
      certification,
      experience,
      consultantFee,
      availableDays,
      availableTimeSlot: { start, end },
      approvalStatus: true,
    },
  })
);
