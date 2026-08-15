const getRecommendedJobs = `
    MATCH (candidate:Candidate {id: $candidateId})
          -[:HAS_SKILL]->(skill:Skill)
          <-[:REQUIRES]-(job:Job)
    OPTIONAL MATCH (job)-[:OFFERED_BY]->(company:Company)
    RETURN job,
           company,
           count(DISTINCT skill) AS matchingSkills
    ORDER BY matchingSkills DESC, job.title
`;

const getProjectBasedRecommendations = `
    MATCH (candidate:Candidate {id: $candidateId})
          -[:WORKED_ON]->(project:Project)
          -[:USES_SKILL]->(skill:Skill)
          <-[:REQUIRES]-(job:Job)
    OPTIONAL MATCH (job)-[:OFFERED_BY]->(company:Company)
    RETURN DISTINCT job,
                    company,
                    collect(DISTINCT skill.name) AS connectedSkills
    ORDER BY job.title
`;

const getJobsThroughProjects = `
    MATCH (candidate:Candidate {id: $candidateId})
          -[:WORKED_ON]->(project:Project)
          -[:USES_SKILL]->(skill:Skill)
          <-[:REQUIRES]-(job:Job)
    OPTIONAL MATCH (job)-[:OFFERED_BY]->(company:Company)
    RETURN DISTINCT
           job,
           company,
           project,
           skill
    ORDER BY job.title
`;

module.exports = {
    getRecommendedJobs,
    getProjectBasedRecommendations,
    getJobsThroughProjects
};