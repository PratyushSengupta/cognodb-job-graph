const { driver } = require("../config/database");

const candidates = [
    {
        id: "c1",
        name: "Arjun Sharma",
        email: "arjun@example.com"
    },
    {
        id: "c2",
        name: "Priya Das",
        email: "priya@example.com"
    },
    {
        id: "c3",
        name: "Rahul Sen",
        email: "rahul@example.com"
    }
];

const skills = [
    { id: "s1", name: "JavaScript" },
    { id: "s2", name: "Node.js" },
    { id: "s3", name: "React" },
    { id: "s4", name: "Java" },
    { id: "s5", name: "Python" },
    { id: "s6", name: "MongoDB" },
    { id: "s7", name: "SQL" }
];

const companies = [
    {
        id: "co1",
        name: "TechNova"
    },
    {
        id: "co2",
        name: "CodeSphere"
    },
    {
        id: "co3",
        name: "DataWorks"
    }
];

const jobs = [
    {
        id: "j1",
        title: "Full Stack Developer",
        location: "Bangalore",
        employmentType: "Full-time"
    },
    {
        id: "j2",
        title: "Backend Developer",
        location: "Hyderabad",
        employmentType: "Full-time"
    },
    {
        id: "j3",
        title: "Software Engineer",
        location: "Pune",
        employmentType: "Full-time"
    }
];

const projects = [
    {
        id: "p1",
        name: "E-Commerce Platform",
        description: "A web application for online shopping."
    },
    {
        id: "p2",
        name: "Banking Application",
        description: "A backend system for banking operations."
    },
    {
        id: "p3",
        name: "Data Analytics Dashboard",
        description: "A dashboard for analysing business data."
    }
];

const candidateSkills = [
    { candidateId: "c1", skillId: "s1" },
    { candidateId: "c1", skillId: "s2" },
    { candidateId: "c1", skillId: "s3" },
    { candidateId: "c1", skillId: "s6" },

    { candidateId: "c2", skillId: "s4" },
    { candidateId: "c2", skillId: "s7" },
    { candidateId: "c2", skillId: "s5" },

    { candidateId: "c3", skillId: "s1" },
    { candidateId: "c3", skillId: "s2" },
    { candidateId: "c3", skillId: "s7" }
];

const candidateProjects = [
    { candidateId: "c1", projectId: "p1" },
    { candidateId: "c2", projectId: "p2" },
    { candidateId: "c3", projectId: "p3" }
];

const projectSkills = [
    { projectId: "p1", skillId: "s1" },
    { projectId: "p1", skillId: "s2" },
    { projectId: "p1", skillId: "s3" },

    { projectId: "p2", skillId: "s4" },
    { projectId: "p2", skillId: "s7" },

    { projectId: "p3", skillId: "s5" },
    { projectId: "p3", skillId: "s7" }
];

const jobSkills = [
    { jobId: "j1", skillId: "s1" },
    { jobId: "j1", skillId: "s2" },
    { jobId: "j1", skillId: "s3" },

    { jobId: "j2", skillId: "s2" },
    { jobId: "j2", skillId: "s6" },

    { jobId: "j3", skillId: "s4" },
    { jobId: "j3", skillId: "s7" }
];

const jobCompanies = [
    { jobId: "j1", companyId: "co1" },
    { jobId: "j2", companyId: "co2" },
    { jobId: "j3", companyId: "co3" }
];

const applications = [
    { candidateId: "c1", jobId: "j1" },
    { candidateId: "c2", jobId: "j3" },
    { candidateId: "c3", jobId: "j2" }
];

const seedDatabase = async () => {
    const session = driver.session();

    try {
        console.log("Clearing existing graph...");

        await session.run(`
            MATCH (n)
            DETACH DELETE n
        `);

        console.log("Creating candidates...");

        await session.run(
            `
            UNWIND $candidates AS candidate
            CREATE (c:Candidate {
                id: candidate.id,
                name: candidate.name,
                email: candidate.email
            })
            `,
            { candidates }
        );

        console.log("Creating skills...");

        await session.run(
            `
            UNWIND $skills AS skill
            CREATE (s:Skill {
                id: skill.id,
                name: skill.name
            })
            `,
            { skills }
        );

        console.log("Creating companies...");

        await session.run(
            `
            UNWIND $companies AS company
            CREATE (c:Company {
                id: company.id,
                name: company.name
            })
            `,
            { companies }
        );

        console.log("Creating jobs...");

        await session.run(
            `
            UNWIND $jobs AS job
            CREATE (j:Job {
                id: job.id,
                title: job.title,
                location: job.location,
                employmentType: job.employmentType
            })
            `,
            { jobs }
        );

        console.log("Creating projects...");

        await session.run(
            `
            UNWIND $projects AS project
            CREATE (p:Project {
                id: project.id,
                name: project.name,
                description: project.description
            })
            `,
            { projects }
        );

        console.log("Creating candidate-skill relationships...");

        await session.run(
            `
            UNWIND $relationships AS relationship
            MATCH (c:Candidate {id: relationship.candidateId})
            MATCH (s:Skill {id: relationship.skillId})
            CREATE (c)-[:HAS_SKILL]->(s)
            `,
            { relationships: candidateSkills }
        );

        console.log("Creating candidate-project relationships...");

        await session.run(
            `
            UNWIND $relationships AS relationship
            MATCH (c:Candidate {id: relationship.candidateId})
            MATCH (p:Project {id: relationship.projectId})
            CREATE (c)-[:WORKED_ON]->(p)
            `,
            { relationships: candidateProjects }
        );

        console.log("Creating project-skill relationships...");

        await session.run(
            `
            UNWIND $relationships AS relationship
            MATCH (p:Project {id: relationship.projectId})
            MATCH (s:Skill {id: relationship.skillId})
            CREATE (p)-[:USES_SKILL]->(s)
            `,
            { relationships: projectSkills }
        );

        console.log("Creating job-skill relationships...");

        await session.run(
            `
            UNWIND $relationships AS relationship
            MATCH (j:Job {id: relationship.jobId})
            MATCH (s:Skill {id: relationship.skillId})
            CREATE (j)-[:REQUIRES]->(s)
            `,
            { relationships: jobSkills }
        );

        console.log("Creating job-company relationships...");

        await session.run(
            `
            UNWIND $relationships AS relationship
            MATCH (j:Job {id: relationship.jobId})
            MATCH (c:Company {id: relationship.companyId})
            CREATE (j)-[:OFFERED_BY]->(c)
            `,
            { relationships: jobCompanies }
        );

        console.log("Creating application relationships...");

        await session.run(
            `
            UNWIND $relationships AS relationship
            MATCH (c:Candidate {id: relationship.candidateId})
            MATCH (j:Job {id: relationship.jobId})
            CREATE (c)-[:APPLIED_TO]->(j)
            `,
            { relationships: applications }
        );

        console.log("Database seeded successfully");
    } catch (error) {
        console.error("Seed failed:", error.message);
    } finally {
        await session.close();
        await driver.close();
    }
};

seedDatabase();