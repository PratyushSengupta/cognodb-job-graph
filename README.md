Job & Skill Recommendation Graph

A graph-powered job recommendation application built with CognoDB, the Neo4j official JavaScript driver, Express.js, and Next.js.

The application models candidates, skills, projects, jobs, and companies as a connected graph and uses Cypher queries to discover relevant job recommendations.

1. Use Case

The application helps candidates explore job opportunities based on their skills and project experience.

Instead of treating candidates, skills, projects, jobs, and companies as isolated records, the application models the relationships between them in a graph.

For example:

Candidate → HAS_SKILL → Skill → REQUIRED_FOR → Job → OFFERED_BY → Company

Candidate → WORKED_ON → Project → USES_SKILL → Skill → REQUIRED_FOR → Job

This allows the application to discover recommendations by traversing connected graph data.

The application can answer questions such as:

Which jobs match a candidate's skills?

Which jobs are connected through skills used in the candidate's projects?

Which companies offer those jobs?

How many skills connect a candidate to a particular job?

2. Why a Graph Database?

A graph database is well suited to this problem because the important information is not only the individual entities, but also the relationships between them.

A relational implementation would require multiple tables and joins between candidates, skills, projects, jobs, and companies.

With CognoDB, these relationships can be represented directly as graph connections.

The application can naturally traverse:

Candidate → Project → Skill → Job → Company

This makes multi-hop relationship queries easier to express and reason about.

The graph model is especially useful for recommendation logic because recommendations depend on connected paths rather than only isolated attributes.

3. Graph Data Model

Node Types

Candidate

Skill

Project

Job

Company

Relationships

Candidate ── HAS_SKILL ────────→ Skill
Candidate ── WORKED_ON ────────→ Project
Project   ── USES_SKILL ───────→ Skill
Skill     ── REQUIRED_FOR ─────→ Job
Job       ── OFFERED_BY ───────→ Company
Candidate ── APPLIED_TO ───────→ Job

Recommendation Traversal

Candidate
    ↓
Project
    ↓
Skill
    ↓
Job
    ↓
Company

This traversal is used by the project-based recommendation feature.

4. Example Graph

Example candidate:

Arjun Sharma

Skills:

JavaScript
Node.js
React
MongoDB

Project:

E-Commerce Platform

Example recommendation paths:

Arjun Sharma
      ↓
E-Commerce Platform
      ↓
Node.js
      ↓
Backend Developer
      ↓
CodeSphere

and:

Arjun Sharma
      ↓
E-Commerce Platform
      ↓
JavaScript / Node.js / React
      ↓
Full Stack Developer
      ↓
TechNova

The frontend displays these relationships through the Graph Relationship Explorer.

5. Technology Stack

Backend

Node.js

Express.js

JavaScript

Neo4j official JavaScript driver

CognoDB

dotenv

CORS

Nodemon

Frontend

Next.js

React

TypeScript

Tailwind CSS

Database

CognoDB Cloud

openCypher

Bolt protocol

6. Project Structure

cognodb-job-graph/
│
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── queries/
│   │   ├── repositories/
│   │   ├── routes/
│   │   ├── seed/
│   │   ├── services/
│   │   └── index.js
│   │
│   ├── .env
│   ├── .gitignore
│   └── package.json
│
├── frontend/
│   ├── app/
│   │   ├── page.tsx
│   │   ├── layout.tsx
│   │   └── globals.css
│   ├── public/
│   ├── .env.local
│   └── package.json
│
└── README.md

7. Backend Setup

Navigate to the backend:

cd backend

Install dependencies:

npm install

Start the development server:

npm run dev

The backend runs on:

http://localhost:5000

8. CognoDB Setup

Create a CognoDB Cloud account.

Create a graph database instance.

Copy the connection URI.

Copy the generated password for the cognodb user.

Store the credentials in environment variables.

The application uses the official Neo4j JavaScript driver to connect to CognoDB over Bolt.

9. Environment Variables

Create:

backend/.env

Example:

COGNODB_URI=bolt+s://<your-instance>.databases.cognodb.com
COGNODB_USERNAME=cognodb
COGNODB_PASSWORD=<your-password>
PORT=5000

Create:

frontend/.env.local

Example:

NEXT_PUBLIC_API_URL=http://localhost:5000

Do not commit environment files or database credentials to GitHub.

10. Seed the Database

From the backend directory:

npm run seed

The seed script creates:

Candidates

Skills

Companies

Jobs

Projects

Candidate-skill relationships

Candidate-project relationships

Project-skill relationships

Job-skill relationships

Job-company relationships

Application relationships

A successful seed operation prints:

Database seeded successfully

11. Main Graph Queries

11.1 Get All Candidates

MATCH (c:Candidate)
RETURN c

This retrieves all candidate nodes.

11.2 Get Candidate Details

The application traverses from a candidate to connected skills and projects.

Conceptually:

MATCH (c:Candidate {id: $candidateId})
OPTIONAL MATCH (c)-[:HAS_SKILL]->(s:Skill)
OPTIONAL MATCH (c)-[:WORKED_ON]->(p:Project)
RETURN c,
       collect(DISTINCT s) AS skills,
       collect(DISTINCT p) AS projects

The candidate ID is passed as a parameter rather than concatenated into the query.

11.3 Get Jobs With Companies and Skills

The application traverses:

Job → Company
Job → Skill

This allows the frontend to display each job together with its company and required skills.

11.4 Skill-Based Job Recommendation

The application finds jobs connected to skills possessed by a candidate.

Conceptually:

MATCH (c:Candidate {id: $candidateId})-[:HAS_SKILL]->(s:Skill)
MATCH (s)-[:REQUIRED_FOR]->(j:Job)
MATCH (j)-[:OFFERED_BY]->(company:Company)
RETURN j,
       company,
       count(DISTINCT s) AS matchingSkills
ORDER BY matchingSkills DESC

This traverses:

Candidate → Skill → Job → Company

The number of shared skills is used to rank recommendations.

11.5 Project-Based Recommendation

The application also uses project experience to discover relevant jobs.

The traversal follows:

Candidate
    ↓
Project
    ↓
Skill
    ↓
Job
    ↓
Company

This demonstrates a multi-hop relationship that would require several joins in a relational implementation.

12. Backend API

Get All Candidates

GET /api/candidates

Get Candidate Details

GET /api/candidates/:candidateId

Get All Jobs

GET /api/jobs

Get Job Details

GET /api/jobs/:jobId

Get Skill-Based Recommendations

GET /api/recommendations/:candidateId

Get Project-Based Recommendations

GET /api/recommendations/:candidateId/projects

Get Jobs Through Projects

GET /api/recommendations/:candidateId/projects/jobs

13. Frontend Setup

Navigate to the frontend:

cd frontend

Install dependencies:

npm install

Create:

frontend/.env.local

Add:

NEXT_PUBLIC_API_URL=http://localhost:5000

Start the frontend:

npm run dev

The frontend runs on:

http://localhost:3000

14. Application Flow

User opens application
        ↓
Frontend loads candidates and jobs
        ↓
User selects a candidate
        ↓
Frontend requests candidate details
        ↓
Backend executes Cypher queries
        ↓
CognoDB traverses graph relationships
        ↓
Backend returns skills, projects and recommendations
        ↓
Frontend displays results
        ↓
Graph Relationship Explorer visualizes:

Candidate → Project → Skill → Job → Company

15. UI Features

The application provides:

Candidate listing

Candidate selection

Candidate skills

Candidate projects

Available jobs

Job companies

Job skills

Skill-based recommendations

Project-based recommendations

Matching skill counts

Graph Relationship Explorer

Loading states

Empty states

Backend/database error handling

16. Graph Relationship Explorer

The Graph Relationship Explorer makes the graph traversal visible to a non-technical user.

Example:

┌──────────────┐
│  CANDIDATE   │
│ Arjun Sharma │
└──────────────┘
       │
       ▼
┌─────────────────────┐
│       PROJECT       │
│ E-Commerce Platform │
└─────────────────────┘
       │
       ▼
┌─────────────────────┐
│        SKILL        │
│ JavaScript / Node.js│
└─────────────────────┘
       │
       ▼
┌─────────────────────┐
│         JOB         │
│ Full Stack Developer│
└─────────────────────┘
       │
       ▼
┌─────────────────────┐
│       COMPANY       │
│      TechNova       │
└─────────────────────┘

The UI renders these graph relationships as connected visual cards.

17. Error Handling

The backend verifies the CognoDB connection during startup.

If the database is unreachable or authentication fails, the server reports the connection failure instead of silently starting with an invalid database connection.

The frontend also displays an error state when the backend cannot be reached.

The UI includes:

Loading state

Empty state

Backend connection error state

Database connection error handling

18. Security and Configuration

Database credentials are stored in environment variables.

Environment files are excluded from Git:

.env
.env.local
.env.*

No CognoDB password or connection secret should be committed to the repository.

19. Running the Complete Application

Terminal 1 — Backend

cd backend
npm install
npm run seed
npm run dev

Backend:

http://localhost:5000

Terminal 2 — Frontend

cd frontend
npm install
npm run dev

Frontend:

http://localhost:3000



20. Hosted Demo

Frontend:

https://cognodb-job-graph.vercel.app

Backend:

https://cognodb-job-graph-pv19.onrender.com


Deployment:

Backend Deployment: Render

Frontend Deployment: Vercel

Source Code: GitHub

21. Production Verification

The deployed application was verified successfully.

Frontend:
https://cognodb-job-graph.vercel.app

Backend:
https://cognodb-job-graph-pv19.onrender.com

Verified functionality:

- Candidate listing
- Job listing
- Candidate selection
- Candidate skills and projects
- Skill-based recommendations
- Project-based recommendations
- Matching skill counts
- Graph Relationship Explorer
- Multiple candidate flows
- Production API connectivity

22. Conclusion

This project demonstrates a complete graph-backed job recommendation application using CognoDB.

The application uses graph relationships between candidates, projects, skills, jobs, and companies to provide recommendations that are naturally expressed as graph traversals.

The project demonstrates:

Graph data modeling

Cypher querying

Multi-hop traversal

Graph-based recommendation logic

Neo4j official driver integration

Backend API architecture

Next.js frontend development

Loading, empty, and error handling

Environment-based configuration

Graph relationship visualization