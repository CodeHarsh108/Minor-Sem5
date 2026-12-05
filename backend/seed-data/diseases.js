/**
 * Reference dataset for the `diseases` collection.
 *
 * Allopathic: commonly used generic medicines (first-line / widely prescribed in India,
 *             per standard treatment guidelines and the WHO/India essential-medicine lists).
 * Ayurvedic:  classical single herbs and formulations from standard Ayurvedic texts and the
 *             Ayurvedic Formulary / Pharmacopoeia of India.
 *
 * Informational only — not a prescription. Doses are intentionally omitted.
 *
 * Order matters: the app's search uses a partial, case-insensitive match and returns the
 * first hit, so general names (e.g. "Fever", "Diabetes", "Arthritis") come before more
 * specific ones that contain the same word.
 */

module.exports = [
  // ── General / infectious ────────────────────────────────────────────────────
  { disease: "Common Cold", Allopathic: ["Paracetamol", "Cetirizine", "Levocetirizine", "Phenylephrine", "Saline Nasal Spray", "Xylometazoline Nasal Drops"], Ayurvedic: ["Tulsi (Holy Basil)", "Sitopaladi Churna", "Trikatu Churna", "Yashtimadhu (Licorice)", "Giloy (Guduchi)", "Lakshmi Vilas Ras"] },
  { disease: "Fever", Allopathic: ["Paracetamol", "Ibuprofen", "Mefenamic Acid"], Ayurvedic: ["Giloy (Guduchi)", "Sudarshan Ghan Vati", "Tulsi (Holy Basil)", "Neem", "Mahasudarshan Churna", "Godanti Bhasma"] },
  { disease: "Infection", Allopathic: ["Amoxicillin", "Amoxicillin-Clavulanate", "Azithromycin", "Cefixime", "Ciprofloxacin", "Doxycycline"], Ayurvedic: ["Neem", "Haridra (Turmeric)", "Giloy (Guduchi)", "Kanchnar Guggulu", "Gandhak Rasayan"] },
  { disease: "Influenza", Allopathic: ["Oseltamivir", "Paracetamol", "Cetirizine"], Ayurvedic: ["Tulsi (Holy Basil)", "Giloy (Guduchi)", "Sudarshan Ghan Vati", "Trikatu Churna", "Ayush Kwath"] },
  { disease: "COVID-19", Allopathic: ["Paracetamol", "Oral Rehydration Salts", "Budesonide Inhaler", "Dexamethasone (severe cases, hospital use)"], Ayurvedic: ["Ayush Kwath", "Giloy (Guduchi)", "Ashwagandha", "Chyawanprash", "Tulsi (Holy Basil)"] },
  { disease: "Dengue", Allopathic: ["Paracetamol", "Oral Rehydration Salts", "Intravenous Fluids"], Ayurvedic: ["Papaya Leaf Extract", "Giloy (Guduchi)", "Tulsi (Holy Basil)", "Amla", "Sudarshan Ghan Vati"] },
  { disease: "Malaria", Allopathic: ["Artemether-Lumefantrine", "Artesunate", "Chloroquine", "Primaquine"], Ayurvedic: ["Giloy (Guduchi)", "Kalmegh (Andrographis)", "Mahasudarshan Churna", "Neem", "Kiratatikta (Chirata)"] },
  { disease: "Typhoid", Allopathic: ["Azithromycin", "Cefixime", "Ceftriaxone", "Ofloxacin"], Ayurvedic: ["Giloy (Guduchi)", "Kalmegh (Andrographis)", "Mahasudarshan Churna", "Bilva (Bael)"] },
  { disease: "Chikungunya", Allopathic: ["Paracetamol", "Oral Rehydration Salts", "Naproxen (after acute phase)"], Ayurvedic: ["Giloy (Guduchi)", "Shallaki (Boswellia)", "Maharasnadi Kwath", "Yograj Guggulu"] },
  { disease: "Tuberculosis", Allopathic: ["Isoniazid", "Rifampicin", "Pyrazinamide", "Ethambutol"], Ayurvedic: ["Ashwagandha", "Chyawanprash", "Vasaka (Adulsa)", "Swarna Vasant Malti Ras", "Draksharishta"] },
  { disease: "Chicken Pox", Allopathic: ["Acyclovir", "Calamine Lotion", "Paracetamol", "Cetirizine"], Ayurvedic: ["Neem", "Haridra (Turmeric)", "Chandan (Sandalwood) Paste", "Giloy (Guduchi)"] },
  { disease: "Measles", Allopathic: ["Vitamin A", "Paracetamol", "Oral Rehydration Salts"], Ayurvedic: ["Neem", "Giloy (Guduchi)", "Chandan (Sandalwood)", "Amla"] },
  { disease: "Mumps", Allopathic: ["Paracetamol", "Ibuprofen"], Ayurvedic: ["Haridra (Turmeric)", "Dashamoola Kwath", "Kanchnar Guggulu"] },
  { disease: "Herpes", Allopathic: ["Acyclovir", "Valacyclovir", "Famciclovir"], Ayurvedic: ["Neem", "Yashtimadhu (Licorice)", "Chandan (Sandalwood)", "Kamdudha Ras"] },
  { disease: "Cholera", Allopathic: ["Oral Rehydration Salts", "Doxycycline", "Azithromycin", "Zinc Sulfate"], Ayurvedic: ["Kutaj (Holarrhena)", "Bilva (Bael)", "Musta (Nagarmotha)"] },
  { disease: "Hepatitis", Allopathic: ["Tenofovir", "Entecavir", "Sofosbuvir", "Ursodeoxycholic Acid"], Ayurvedic: ["Bhumi Amla (Phyllanthus)", "Kutki (Picrorhiza)", "Punarnava", "Arogyavardhini Vati", "Kalmegh (Andrographis)"] },
  { disease: "Jaundice", Allopathic: ["Ursodeoxycholic Acid", "Vitamin K", "Intravenous Fluids"], Ayurvedic: ["Bhumi Amla (Phyllanthus)", "Kutki (Picrorhiza)", "Punarnava", "Arogyavardhini Vati", "Phalatrikadi Kwath"] },
  { disease: "Worm Infestation", Allopathic: ["Albendazole", "Mebendazole", "Ivermectin"], Ayurvedic: ["Vidanga (Embelia)", "Krimighna Vati", "Krimikuthar Ras", "Neem"] },
  { disease: "Scabies", Allopathic: ["Permethrin Cream", "Ivermectin", "Benzyl Benzoate Lotion"], Ayurvedic: ["Neem", "Gandhak Rasayan", "Karanja Oil", "Haridra (Turmeric)"] },
  { disease: "Fungal Infection", Allopathic: ["Clotrimazole Cream", "Terbinafine", "Fluconazole", "Ketoconazole Cream", "Itraconazole"], Ayurvedic: ["Neem", "Haridra (Turmeric)", "Gandhak Rasayan", "Chakramarda", "Karanja Oil"] },

  // ── Respiratory ─────────────────────────────────────────────────────────────
  { disease: "Cough", Allopathic: ["Dextromethorphan", "Ambroxol", "Guaifenesin", "Levocetirizine"], Ayurvedic: ["Sitopaladi Churna", "Vasaka (Adulsa)", "Yashtimadhu (Licorice)", "Talisadi Churna", "Kantakari"] },
  { disease: "Asthma", Allopathic: ["Salbutamol Inhaler", "Budesonide Inhaler", "Formoterol-Budesonide Inhaler", "Montelukast", "Prednisolone (acute attacks)"], Ayurvedic: ["Vasaka (Adulsa)", "Kantakari", "Pushkarmool", "Sitopaladi Churna", "Kanakasava", "Shwas Kuthar Ras"] },
  { disease: "Bronchitis", Allopathic: ["Amoxicillin", "Ambroxol", "Salbutamol", "Paracetamol"], Ayurvedic: ["Vasaka (Adulsa)", "Talisadi Churna", "Sitopaladi Churna", "Kantakari", "Agastya Haritaki Rasayana"] },
  { disease: "Pneumonia", Allopathic: ["Amoxicillin", "Azithromycin", "Ceftriaxone", "Levofloxacin"], Ayurvedic: ["Vasaka (Adulsa)", "Giloy (Guduchi)", "Pippali (Long Pepper)", "Sitopaladi Churna"] },
  { disease: "Sinusitis", Allopathic: ["Amoxicillin-Clavulanate", "Fluticasone Nasal Spray", "Saline Nasal Irrigation", "Cetirizine"], Ayurvedic: ["Anu Taila (Nasya)", "Trikatu Churna", "Haridra (Turmeric)", "Chitrak Haritaki", "Laxmi Vilas Ras"] },
  { disease: "Allergic Rhinitis", Allopathic: ["Cetirizine", "Levocetirizine", "Fexofenadine", "Fluticasone Nasal Spray", "Montelukast"], Ayurvedic: ["Haridra Khand", "Anu Taila (Nasya)", "Tulsi (Holy Basil)", "Chitrak Haritaki", "Trikatu Churna"] },
  { disease: "Sore Throat", Allopathic: ["Paracetamol", "Povidone-Iodine Gargle", "Amoxicillin (if bacterial)"], Ayurvedic: ["Yashtimadhu (Licorice)", "Khadiradi Vati", "Haridra (Turmeric) with warm milk", "Triphala Gargle"] },
  { disease: "Tonsillitis", Allopathic: ["Amoxicillin", "Penicillin V", "Paracetamol", "Ibuprofen"], Ayurvedic: ["Kanchnar Guggulu", "Khadiradi Vati", "Yashtimadhu (Licorice)", "Haridra (Turmeric)"] },
  { disease: "COPD", Allopathic: ["Tiotropium Inhaler", "Salmeterol-Fluticasone Inhaler", "Salbutamol Inhaler", "Doxofylline"], Ayurvedic: ["Vasaka (Adulsa)", "Pippali (Long Pepper)", "Agastya Haritaki Rasayana", "Kantakari", "Chyawanprash"] },

  // ── Metabolic / endocrine ───────────────────────────────────────────────────
  { disease: "Diabetes", Allopathic: ["Metformin", "Glimepiride", "Sitagliptin", "Dapagliflozin", "Empagliflozin", "Insulin"], Ayurvedic: ["Gudmar (Gymnema)", "Jamun Seed Powder", "Karela (Bitter Gourd)", "Methi (Fenugreek)", "Vijaysar", "Nishamalaki Churna"] },
  { disease: "Type 1 Diabetes", Allopathic: ["Insulin Glargine", "Insulin Aspart", "Insulin Lispro", "Regular Insulin"], Ayurvedic: ["Gudmar (Gymnema) (adjunct only)", "Methi (Fenugreek) (adjunct only)"] },
  { disease: "Hypothyroidism", Allopathic: ["Levothyroxine"], Ayurvedic: ["Kanchnar Guggulu", "Ashwagandha", "Varunadi Kwath", "Trikatu Churna"] },
  { disease: "Hyperthyroidism", Allopathic: ["Methimazole", "Carbimazole", "Propylthiouracil", "Propranolol"], Ayurvedic: ["Brahmi", "Jatamansi", "Shankhpushpi", "Praval Pishti"] },
  { disease: "Obesity", Allopathic: ["Orlistat", "Semaglutide", "Liraglutide"], Ayurvedic: ["Triphala Guggulu", "Medohar Guggulu", "Vrikshamla (Garcinia)", "Guggulu", "Navaka Guggulu"] },
  { disease: "High Cholesterol", Allopathic: ["Atorvastatin", "Rosuvastatin", "Ezetimibe", "Fenofibrate"], Ayurvedic: ["Arjuna", "Guggulu", "Lahsun (Garlic)", "Triphala Guggulu", "Medohar Guggulu"] },
  { disease: "Gout", Allopathic: ["Allopurinol", "Febuxostat", "Colchicine", "Naproxen"], Ayurvedic: ["Kaishore Guggulu", "Giloy (Guduchi)", "Punarnava", "Gokshura", "Varunadi Kwath"] },
  { disease: "PCOS", Allopathic: ["Metformin", "Combined Oral Contraceptive Pill", "Letrozole", "Spironolactone"], Ayurvedic: ["Shatavari", "Kanchnar Guggulu", "Ashokarishta", "Rajapravartini Vati", "Pushyanug Churna"] },
  { disease: "Vitamin D Deficiency", Allopathic: ["Cholecalciferol (Vitamin D3)", "Calcium Carbonate"], Ayurvedic: ["Praval Pishti", "Mukta Shukti Bhasma", "Ashwagandha"] },
  { disease: "Anemia", Allopathic: ["Ferrous Sulfate", "Ferrous Ascorbate", "Folic Acid", "Vitamin B12 (Cyanocobalamin)", "Iron Sucrose (IV)"], Ayurvedic: ["Punarnava Mandur", "Navayas Loha", "Dhatri Loha", "Lohasava", "Amla"] },

  // ── Cardiovascular ──────────────────────────────────────────────────────────
  { disease: "Hypertension", Allopathic: ["Amlodipine", "Telmisartan", "Losartan", "Hydrochlorothiazide", "Metoprolol"], Ayurvedic: ["Arjuna", "Sarpagandha", "Ashwagandha", "Lahsun (Garlic)", "Jatamansi", "Brahmi"] },
  { disease: "Low Blood Pressure", Allopathic: ["Fludrocortisone", "Midodrine", "Oral Rehydration Salts"], Ayurvedic: ["Ashwagandha", "Shatavari", "Yashtimadhu (Licorice)", "Draksharishta"] },
  { disease: "Coronary Artery Disease", Allopathic: ["Aspirin", "Atorvastatin", "Clopidogrel", "Metoprolol", "Nitroglycerin"], Ayurvedic: ["Arjuna", "Pushkarmool", "Guggulu", "Hridayarnava Ras", "Prabhakar Vati"] },
  { disease: "Heart Failure", Allopathic: ["Furosemide", "Sacubitril-Valsartan", "Carvedilol", "Spironolactone", "Dapagliflozin"], Ayurvedic: ["Arjuna", "Punarnava", "Pushkarmool", "Hridayarnava Ras"] },
  { disease: "Varicose Veins", Allopathic: ["Diosmin-Hesperidin", "Calcium Dobesilate", "Compression Stockings"], Ayurvedic: ["Kaishore Guggulu", "Manjistha", "Punarnava", "Chandraprabha Vati"] },

  // ── Digestive ───────────────────────────────────────────────────────────────
  { disease: "Acidity", Allopathic: ["Pantoprazole", "Omeprazole", "Famotidine", "Antacid Gel (Magaldrate)"], Ayurvedic: ["Avipattikar Churna", "Amla", "Yashtimadhu (Licorice)", "Kamdudha Ras", "Sutshekhar Ras"] },
  { disease: "GERD", Allopathic: ["Pantoprazole", "Esomeprazole", "Rabeprazole", "Domperidone", "Sodium Alginate"], Ayurvedic: ["Avipattikar Churna", "Sutshekhar Ras", "Yashtimadhu (Licorice)", "Praval Panchamrit"] },
  { disease: "Peptic Ulcer", Allopathic: ["Omeprazole", "Pantoprazole", "Amoxicillin + Clarithromycin (H. pylori therapy)", "Sucralfate"], Ayurvedic: ["Yashtimadhu (Licorice)", "Kamdudha Ras", "Shatavari", "Amla"] },
  { disease: "Indigestion", Allopathic: ["Domperidone", "Pantoprazole", "Simethicone", "Pancreatin"], Ayurvedic: ["Hingvashtak Churna", "Chitrakadi Vati", "Trikatu Churna", "Lavan Bhaskar Churna", "Ajwain"] },
  { disease: "Bloating", Allopathic: ["Simethicone", "Activated Charcoal", "Domperidone"], Ayurvedic: ["Hingvashtak Churna", "Ajwain", "Shankh Vati", "Saunf (Fennel)"] },
  { disease: "Constipation", Allopathic: ["Lactulose", "Isabgol (Psyllium Husk)", "Polyethylene Glycol", "Bisacodyl"], Ayurvedic: ["Triphala Churna", "Haritaki", "Isabgol", "Abhayarishta", "Panchasakar Churna"] },
  { disease: "Diarrhea", Allopathic: ["Oral Rehydration Salts", "Zinc Sulfate", "Loperamide", "Racecadotril"], Ayurvedic: ["Kutaj Ghan Vati", "Bilva (Bael)", "Musta (Nagarmotha)", "Dadimashtak Churna"] },
  { disease: "Dysentery", Allopathic: ["Metronidazole", "Ciprofloxacin", "Oral Rehydration Salts", "Tinidazole"], Ayurvedic: ["Kutaj Ghan Vati", "Kutajarishta", "Bilva (Bael)", "Isabgol"] },
  { disease: "Irritable Bowel Syndrome", Allopathic: ["Mebeverine", "Dicyclomine", "Isabgol (Psyllium Husk)", "Loperamide"], Ayurvedic: ["Bilva (Bael)", "Kutaj Ghan Vati", "Takrarishta", "Jatiphaladi Churna"] },
  { disease: "Piles", Allopathic: ["Isabgol (Psyllium Husk)", "Lidocaine Ointment", "Diosmin-Hesperidin", "Lactulose"], Ayurvedic: ["Arshoghni Vati", "Triphala Guggulu", "Kankayan Vati", "Abhayarishta", "Suran (Elephant Foot Yam)"] },
  { disease: "Fissure", Allopathic: ["Diltiazem Ointment", "Lidocaine Ointment", "Lactulose", "Isabgol (Psyllium Husk)"], Ayurvedic: ["Jatyadi Taila", "Triphala Guggulu", "Triphala Churna"] },
  { disease: "Fatty Liver", Allopathic: ["Vitamin E", "Pioglitazone", "Ursodeoxycholic Acid"], Ayurvedic: ["Bhumi Amla (Phyllanthus)", "Kutki (Picrorhiza)", "Punarnava", "Arogyavardhini Vati", "Liv.52-type Polyherbal (Kasni, Bhringraj)"] },
  { disease: "Gallstones", Allopathic: ["Ursodeoxycholic Acid", "Drotaverine (pain)", "Cholecystectomy (surgery)"], Ayurvedic: ["Kutki (Picrorhiza)", "Punarnava", "Arogyavardhini Vati", "Bhumi Amla (Phyllanthus)"] },
  { disease: "Nausea and Vomiting", Allopathic: ["Ondansetron", "Domperidone", "Metoclopramide"], Ayurvedic: ["Ginger (Shunthi)", "Eladi Vati", "Mayurpiccha Bhasma", "Bilva (Bael)"] },
  { disease: "Mouth Ulcers", Allopathic: ["Triamcinolone Oral Paste", "Choline Salicylate Gel", "Vitamin B Complex"], Ayurvedic: ["Khadiradi Vati", "Yashtimadhu (Licorice)", "Triphala Gargle", "Irimedadi Taila"] },
  { disease: "Loss of Appetite", Allopathic: ["Cyproheptadine", "Vitamin B Complex"], Ayurvedic: ["Chitrakadi Vati", "Hingvashtak Churna", "Draksharishta", "Lavan Bhaskar Churna"] },

  // ── Musculoskeletal ─────────────────────────────────────────────────────────
  { disease: "Arthritis", Allopathic: ["Paracetamol", "Diclofenac", "Ibuprofen", "Naproxen"], Ayurvedic: ["Shallaki (Boswellia)", "Yograj Guggulu", "Ashwagandha", "Haridra (Turmeric)", "Maharasnadi Kwath"] },
  { disease: "Osteoarthritis", Allopathic: ["Paracetamol", "Diclofenac Gel", "Etoricoxib", "Glucosamine", "Intra-articular Hyaluronic Acid"], Ayurvedic: ["Shallaki (Boswellia)", "Yograj Guggulu", "Mahanarayan Taila", "Rasnadi Guggulu", "Ashwagandha"] },
  { disease: "Rheumatoid Arthritis", Allopathic: ["Methotrexate", "Hydroxychloroquine", "Sulfasalazine", "Leflunomide", "Prednisolone"], Ayurvedic: ["Simhanad Guggulu", "Maharasnadi Kwath", "Shallaki (Boswellia)", "Giloy (Guduchi)", "Vatari Guggulu"] },
  { disease: "Back Pain", Allopathic: ["Paracetamol", "Ibuprofen", "Thiocolchicoside", "Diclofenac Gel"], Ayurvedic: ["Yograj Guggulu", "Mahanarayan Taila", "Ashwagandha", "Dashamoola Kwath", "Rasnadi Guggulu"] },
  { disease: "Sciatica", Allopathic: ["Pregabalin", "Gabapentin", "Diclofenac", "Methylcobalamin"], Ayurvedic: ["Yograj Guggulu", "Ekangveer Ras", "Mahanarayan Taila", "Rasnasaptak Kwath"] },
  { disease: "Cervical Spondylosis", Allopathic: ["Paracetamol", "Etoricoxib", "Thiocolchicoside", "Pregabalin"], Ayurvedic: ["Yograj Guggulu", "Ekangveer Ras", "Mahanarayan Taila", "Dashamoola Kwath"] },
  { disease: "Osteoporosis", Allopathic: ["Alendronate", "Calcium Carbonate", "Cholecalciferol (Vitamin D3)", "Denosumab"], Ayurvedic: ["Asthi Shrinkhala (Hadjod)", "Praval Pishti", "Laksha Guggulu", "Mukta Shukti Bhasma"] },
  { disease: "Muscle Cramps", Allopathic: ["Magnesium Supplement", "Calcium Carbonate", "Thiocolchicoside"], Ayurvedic: ["Ashwagandha", "Mahanarayan Taila", "Praval Pishti"] },
  { disease: "Frozen Shoulder", Allopathic: ["Paracetamol", "Naproxen", "Intra-articular Corticosteroid Injection"], Ayurvedic: ["Yograj Guggulu", "Mahanarayan Taila", "Rasnadi Guggulu", "Dashamoola Kwath"] },
  { disease: "Fracture Healing", Allopathic: ["Calcium Carbonate", "Cholecalciferol (Vitamin D3)", "Paracetamol"], Ayurvedic: ["Asthi Shrinkhala (Hadjod)", "Laksha Guggulu", "Abha Guggulu", "Praval Pishti"] },

  // ── Neurological / mental health ────────────────────────────────────────────
  { disease: "Headache", Allopathic: ["Paracetamol", "Ibuprofen", "Aspirin"], Ayurvedic: ["Shirashooladi Vajra Ras", "Pathyadi Kwath", "Brahmi", "Godanti Bhasma"] },
  { disease: "Migraine", Allopathic: ["Sumatriptan", "Naproxen", "Propranolol", "Flunarizine", "Topiramate"], Ayurvedic: ["Brahmi", "Shirashooladi Vajra Ras", "Pathyadi Kwath", "Godanti Bhasma", "Anu Taila (Nasya)"] },
  { disease: "Insomnia", Allopathic: ["Melatonin", "Zolpidem", "Trazodone"], Ayurvedic: ["Ashwagandha", "Brahmi", "Jatamansi", "Tagar (Valerian)", "Sarpagandha"] },
  { disease: "Anxiety", Allopathic: ["Sertraline", "Escitalopram", "Buspirone", "Propranolol"], Ayurvedic: ["Ashwagandha", "Brahmi", "Shankhpushpi", "Jatamansi", "Saraswatarishta"] },
  { disease: "Depression", Allopathic: ["Sertraline", "Escitalopram", "Fluoxetine", "Mirtazapine"], Ayurvedic: ["Ashwagandha", "Brahmi", "Shankhpushpi", "Mandukaparni", "Saraswatarishta"] },
  { disease: "Stress", Allopathic: ["Propranolol (situational)", "Counselling / Psychotherapy"], Ayurvedic: ["Ashwagandha", "Brahmi", "Jatamansi", "Shankhpushpi", "Tulsi (Holy Basil)"] },
  { disease: "Epilepsy", Allopathic: ["Sodium Valproate", "Levetiracetam", "Carbamazepine", "Phenytoin", "Lamotrigine"], Ayurvedic: ["Brahmi", "Vacha (Calamus)", "Shankhpushpi", "Smritisagar Ras", "Kalyanaka Ghrita"] },
  { disease: "Parkinson's Disease", Allopathic: ["Levodopa-Carbidopa", "Pramipexole", "Ropinirole", "Rasagiline"], Ayurvedic: ["Kapikacchu (Mucuna pruriens)", "Ashwagandha", "Bala", "Brahmi"] },
  { disease: "Alzheimer's Disease", Allopathic: ["Donepezil", "Rivastigmine", "Memantine"], Ayurvedic: ["Brahmi", "Shankhpushpi", "Mandukaparni", "Ashwagandha", "Medhya Rasayana"] },
  { disease: "Vertigo", Allopathic: ["Betahistine", "Cinnarizine", "Prochlorperazine"], Ayurvedic: ["Brahmi", "Sutshekhar Ras", "Ashwagandha", "Saraswatarishta"] },
  { disease: "Neuropathy", Allopathic: ["Pregabalin", "Gabapentin", "Duloxetine", "Methylcobalamin"], Ayurvedic: ["Ashwagandha", "Bala", "Ekangveer Ras", "Mahanarayan Taila"] },
  { disease: "Memory Loss", Allopathic: ["Vitamin B12 (Cyanocobalamin)", "Donepezil (dementia)"], Ayurvedic: ["Brahmi", "Shankhpushpi", "Mandukaparni", "Vacha (Calamus)", "Brahmi Ghrita"] },
  { disease: "ADHD", Allopathic: ["Methylphenidate", "Atomoxetine"], Ayurvedic: ["Brahmi", "Mandukaparni", "Shankhpushpi", "Jatamansi"] },
  { disease: "Bell's Palsy", Allopathic: ["Prednisolone", "Valacyclovir", "Artificial Tears"], Ayurvedic: ["Ekangveer Ras", "Ashwagandha", "Bala", "Mahanarayan Taila"] },

  // ── Skin ────────────────────────────────────────────────────────────────────
  { disease: "Acne", Allopathic: ["Benzoyl Peroxide Gel", "Adapalene Gel", "Clindamycin Gel", "Doxycycline", "Isotretinoin"], Ayurvedic: ["Neem", "Manjistha", "Haridra (Turmeric)", "Kaishore Guggulu", "Arogyavardhini Vati"] },
  { disease: "Eczema", Allopathic: ["Hydrocortisone Cream", "Tacrolimus Ointment", "Emollients", "Cetirizine"], Ayurvedic: ["Neem", "Manjistha", "Mahamanjishthadi Kwath", "Gandhak Rasayan", "Khadirarishta"] },
  { disease: "Psoriasis", Allopathic: ["Clobetasol Cream", "Calcipotriol Ointment", "Methotrexate", "Coal Tar Shampoo"], Ayurvedic: ["Panchatikta Ghrita Guggulu", "Mahamanjishthadi Kwath", "Khadirarishta", "Neem", "Gandhak Rasayan"] },
  { disease: "Urticaria", Allopathic: ["Cetirizine", "Levocetirizine", "Fexofenadine", "Montelukast"], Ayurvedic: ["Haridra Khand", "Sutshekhar Ras", "Neem", "Giloy (Guduchi)"] },
  { disease: "Vitiligo", Allopathic: ["Tacrolimus Ointment", "Mometasone Cream", "Phototherapy (NB-UVB)"], Ayurvedic: ["Bakuchi (Psoralea)", "Khadirarishta", "Arogyavardhini Vati", "Manjistha"] },
  { disease: "Dandruff", Allopathic: ["Ketoconazole Shampoo", "Selenium Sulfide Shampoo", "Zinc Pyrithione Shampoo"], Ayurvedic: ["Neem Oil", "Bhringraj Oil", "Triphala", "Lemon and Coconut Oil"] },
  { disease: "Hair Fall", Allopathic: ["Minoxidil Solution", "Finasteride", "Biotin", "Iron Supplement (if deficient)"], Ayurvedic: ["Bhringraj", "Amla", "Neelibhringadi Taila", "Brahmi", "Narasimha Rasayana"] },
  { disease: "Sunburn", Allopathic: ["Aloe Vera Gel", "Hydrocortisone Cream", "Ibuprofen"], Ayurvedic: ["Aloe Vera (Kumari)", "Chandan (Sandalwood)", "Shatadhauta Ghrita"] },
  { disease: "Wounds", Allopathic: ["Povidone-Iodine", "Mupirocin Ointment", "Silver Sulfadiazine Cream"], Ayurvedic: ["Jatyadi Taila", "Haridra (Turmeric)", "Neem", "Triphala Guggulu"] },
  { disease: "Boils", Allopathic: ["Mupirocin Ointment", "Cephalexin", "Warm Compress"], Ayurvedic: ["Gandhak Rasayan", "Kaishore Guggulu", "Neem", "Triphala Guggulu"] },

  // ── Kidney / urinary ────────────────────────────────────────────────────────
  { disease: "Urinary Tract Infection", Allopathic: ["Nitrofurantoin", "Fosfomycin", "Cefixime", "Ciprofloxacin"], Ayurvedic: ["Chandraprabha Vati", "Gokshura", "Punarnava", "Chandanasava", "Varunadi Kwath"] },
  { disease: "Kidney Stones", Allopathic: ["Tamsulosin", "Potassium Citrate", "Diclofenac (pain)", "Drotaverine"], Ayurvedic: ["Pashanbhed", "Gokshura", "Varunadi Kwath", "Punarnava", "Chandraprabha Vati"] },
  { disease: "Chronic Kidney Disease", Allopathic: ["Telmisartan", "Furosemide", "Sodium Bicarbonate", "Erythropoietin", "Calcium Acetate"], Ayurvedic: ["Punarnava", "Gokshura", "Varunadi Kwath", "Chandraprabha Vati"] },
  { disease: "Enlarged Prostate", Allopathic: ["Tamsulosin", "Silodosin", "Finasteride", "Dutasteride"], Ayurvedic: ["Kanchnar Guggulu", "Gokshura", "Varunadi Kwath", "Punarnava", "Chandraprabha Vati"] },
  { disease: "Edema", Allopathic: ["Furosemide", "Spironolactone", "Hydrochlorothiazide"], Ayurvedic: ["Punarnava", "Punarnavadi Mandur", "Gokshura", "Dashamoola Kwath"] },

  // ── Women's health ──────────────────────────────────────────────────────────
  { disease: "Menstrual Cramps", Allopathic: ["Mefenamic Acid", "Ibuprofen", "Drotaverine", "Dicyclomine"], Ayurvedic: ["Dashamoolarishta", "Ashokarishta", "Hingvashtak Churna", "Rajahpravartini Vati"] },
  { disease: "Irregular Periods", Allopathic: ["Medroxyprogesterone", "Norethisterone", "Combined Oral Contraceptive Pill"], Ayurvedic: ["Ashokarishta", "Kumaryasava", "Rajahpravartini Vati", "Shatavari"] },
  { disease: "Heavy Menstrual Bleeding", Allopathic: ["Tranexamic Acid", "Mefenamic Acid", "Norethisterone", "Ferrous Sulfate"], Ayurvedic: ["Ashoka", "Pushyanug Churna", "Lodhra", "Bolbaddha Ras"] },
  { disease: "Leucorrhoea", Allopathic: ["Clotrimazole Vaginal Tablet", "Metronidazole", "Fluconazole"], Ayurvedic: ["Pushyanug Churna", "Lodhra", "Ashokarishta", "Patrangasava"] },
  { disease: "Menopause Symptoms", Allopathic: ["Hormone Replacement Therapy", "Calcium + Vitamin D3", "Gabapentin (hot flashes)"], Ayurvedic: ["Shatavari", "Ashwagandha", "Ashokarishta", "Praval Pishti", "Brahmi"] },
  { disease: "Low Breast Milk", Allopathic: ["Domperidone"], Ayurvedic: ["Shatavari", "Methi (Fenugreek)", "Jeera (Cumin)", "Vidarikand"] },
  { disease: "Infertility", Allopathic: ["Clomiphene Citrate", "Letrozole", "Folic Acid", "Gonadotropins"], Ayurvedic: ["Shatavari", "Ashwagandha", "Phala Ghrita", "Kapikacchu (Mucuna pruriens)", "Gokshura"] },

  // ── Eye / ENT / dental ──────────────────────────────────────────────────────
  { disease: "Conjunctivitis", Allopathic: ["Moxifloxacin Eye Drops", "Chloramphenicol Eye Drops", "Olopatadine Eye Drops", "Artificial Tears"], Ayurvedic: ["Triphala Eye Wash", "Netra Bindu (Ayurvedic eye drops)", "Haridra (Turmeric)", "Yashtimadhu (Licorice)"] },
  { disease: "Dry Eyes", Allopathic: ["Carboxymethylcellulose Eye Drops", "Hydroxypropyl Methylcellulose Drops", "Cyclosporine Eye Drops"], Ayurvedic: ["Triphala Ghrita", "Saptamrit Loha", "Ghee (Tarpana)"] },
  { disease: "Ear Infection", Allopathic: ["Amoxicillin", "Ciprofloxacin Ear Drops", "Paracetamol"], Ayurvedic: ["Bilva Taila (ear drops)", "Haridra (Turmeric)", "Sariva"] },
  { disease: "Toothache", Allopathic: ["Ibuprofen", "Paracetamol", "Amoxicillin (if abscess)", "Benzocaine Gel"], Ayurvedic: ["Laung (Clove) Oil", "Irimedadi Taila", "Khadiradi Vati", "Babool"] },
  { disease: "Gum Disease", Allopathic: ["Chlorhexidine Mouthwash", "Metronidazole", "Doxycycline"], Ayurvedic: ["Irimedadi Taila", "Triphala Gargle", "Khadiradi Vati", "Babool", "Neem Datun"] },
  { disease: "Bad Breath", Allopathic: ["Chlorhexidine Mouthwash", "Tongue Cleaning"], Ayurvedic: ["Elaichi (Cardamom)", "Triphala Gargle", "Khadiradi Vati", "Laung (Clove)"] },

  // ── General wellness ────────────────────────────────────────────────────────
  { disease: "Weakness", Allopathic: ["Multivitamin", "Vitamin B Complex", "Iron Supplement (if deficient)"], Ayurvedic: ["Ashwagandha", "Chyawanprash", "Shatavari", "Draksharishta", "Bala"] },
  { disease: "Low Immunity", Allopathic: ["Vitamin C", "Zinc Supplement", "Vitamin D3"], Ayurvedic: ["Chyawanprash", "Giloy (Guduchi)", "Amla", "Ashwagandha", "Tulsi (Holy Basil)"] },
  { disease: "Erectile Dysfunction", Allopathic: ["Sildenafil", "Tadalafil"], Ayurvedic: ["Ashwagandha", "Shilajit", "Kapikacchu (Mucuna pruriens)", "Gokshura", "Safed Musli"] },
  { disease: "Motion Sickness", Allopathic: ["Promethazine", "Dimenhydrinate", "Cinnarizine"], Ayurvedic: ["Ginger (Shunthi)", "Eladi Vati", "Elaichi (Cardamom)"] },
  { disease: "Dehydration", Allopathic: ["Oral Rehydration Salts", "Intravenous Fluids"], Ayurvedic: ["Coconut Water", "Shadanga Paniya", "Dhanyaka Hima (Coriander infusion)"] },
  { disease: "Heat Stroke", Allopathic: ["Oral Rehydration Salts", "Intravenous Fluids", "Paracetamol"], Ayurvedic: ["Chandanasava", "Ushirasava", "Coconut Water", "Kokum Sharbat"] },
];
