const candidateService = require("../services/candidate.service");

const getAllCandidates = async (req, res, next) => {
    try {
        const records = await candidateService.getAllCandidates();

        const candidates = records.map((record) => {
            return record.get("c").properties;
        });

        res.status(200).json({
            success: true,
            data: candidates
        });
    } catch (error) {
        next(error);
    }
};

const getCandidateById = async (req, res, next) => {
    try {
        const { candidateId } = req.params;

        const records = await candidateService.getCandidateById(
            candidateId
        );

        if (records.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Candidate not found"
            });
        }

        const candidate = records[0];

        res.status(200).json({
            success: true,
            data: {
                candidate: candidate.get("c").properties,
                skills: candidate.get("skills").map((skill) => skill.properties),
                projects: candidate.get("projects").map((project) => project.properties)
            }
        });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    getAllCandidates,
    getCandidateById
};