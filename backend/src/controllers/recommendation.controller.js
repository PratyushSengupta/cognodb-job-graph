const recommendationService = require("../services/recommendation.service");

const getRecommendedJobs = async (req, res, next) => {
    try {
        const { candidateId } = req.params;

        const records =
            await recommendationService.getRecommendedJobs(candidateId);

        const recommendations = records.map((record) => {
            return {
                job: record.get("job").properties,
                company: record.get("company").properties,
                matchingSkills: record.get("matchingSkills").toNumber()
            };
        });

        res.status(200).json({
            success: true,
            data: recommendations
        });
    } catch (error) {
        next(error);
    }
};

const getProjectBasedRecommendations = async (req, res, next) => {
    try {
        const { candidateId } = req.params;

        const records =
            await recommendationService.getProjectBasedRecommendations(
                candidateId
            );

        const recommendations = records.map((record) => {
            return {
                job: record.get("job").properties,
                company: record.get("company").properties,
                connectedSkills: record.get("connectedSkills")
            };
        });

        res.status(200).json({
            success: true,
            data: recommendations
        });
    } catch (error) {
        next(error);
    }
};

const getJobsThroughProjects = async (req, res, next) => {
    try {
        const { candidateId } = req.params;

        const records =
            await recommendationService.getJobsThroughProjects(
                candidateId
            );

        const results = records.map((record) => {
            return {
                job: record.get("job").properties,
                company: record.get("company").properties,
                project: record.get("project").properties,
                skill: record.get("skill").properties
            };
        });

        res.status(200).json({
            success: true,
            data: results
        });
    } catch (error) {
        next(error);
    }
};


module.exports = {
    getRecommendedJobs,
    getProjectBasedRecommendations,
    getJobsThroughProjects
};