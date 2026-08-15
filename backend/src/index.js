const express = require("express");
const cors = require("cors");
require("dotenv").config();

const { verifyConnection } = require("./config/database");

const candidateRoutes = require("./routes/candidate.routes");
const jobRoutes = require("./routes/job.routes");
const recommendationRoutes = require("./routes/recommendation.routes");
const errorHandler = require("./middleware/errorHandler");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/candidates", candidateRoutes);
app.use("/api/jobs", jobRoutes);
app.use("/api/recommendations", recommendationRoutes);

app.get("/", (req, res) => {
    res.json({
        success: true,
        message: "Job & Skill Recommendation Graph API"
    });
});
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

const startServer = async () => {
    await verifyConnection();

    app.listen(PORT, "0.0.0.0", () => {
        console.log(`Server running on port ${PORT}`);
    });
};

startServer();