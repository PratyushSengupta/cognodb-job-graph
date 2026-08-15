const getAllCandidates = `
    MATCH (c:Candidate)
    RETURN c
    ORDER BY c.name
`;

const getCandidateById = `
    MATCH (c:Candidate {id: $candidateId})
    OPTIONAL MATCH (c)-[:HAS_SKILL]->(s:Skill)
    OPTIONAL MATCH (c)-[:WORKED_ON]->(p:Project)
    RETURN c,
           collect(DISTINCT s) AS skills,
           collect(DISTINCT p) AS projects
`;

module.exports = {
    getAllCandidates,
    getCandidateById
};