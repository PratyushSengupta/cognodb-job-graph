const getAllJobs = `
    MATCH (j:Job)-[:OFFERED_BY]->(c:Company)
    OPTIONAL MATCH (j)-[:REQUIRES]->(s:Skill)
    RETURN j,
           c,
           collect(DISTINCT s) AS skills
    ORDER BY j.title
`;

const getJobById = `
    MATCH (j:Job {id: $jobId})
    OPTIONAL MATCH (j)-[:OFFERED_BY]->(c:Company)
    OPTIONAL MATCH (j)-[:REQUIRES]->(s:Skill)
    RETURN j,
           c,
           collect(DISTINCT s) AS skills
`;

module.exports = {
    getAllJobs,
    getJobById
};