
const authRoutes = require("../routes/auth.route.js");
const userRoutes = require("../routes/users.route.js");
const database = require("../config/database.js");
const cookieParser = require("cookie-parser");
const cors = require("cors");
const dotenv = require("dotenv");
dotenv.config();
const express = require("express");
const app = express();

app.use(
	cors({
		// origin: process.env.FRONTEND_URL || "http://localhost:3000",
		origin: true,
		credentials: true,
	})
);

// Setting up port number
const PORT = process.env.PORT;

// Connecting to database
database.connect();
 
// Middlewares
app.use(express.urlencoded({ extended: false }));
app.use(express.json());
app.use(cookieParser());

// Setting up routes
app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/user", userRoutes);

// Testing the server
app.get("/", (req, res) => {
	res.send("<h1> AyurSamhita- A complete HealthCare Platform </h1>")
});

// Listening to the server (locally only — on Vercel the exported app is used as a serverless handler)
if (!process.env.VERCEL) {
	app.listen(PORT || 8002, () => {
		console.log(`App is listening at ${PORT || 8002}`);
	});
}

module.exports = app;

// End of code.
