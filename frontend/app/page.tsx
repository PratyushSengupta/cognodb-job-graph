"use client";

import { useEffect, useState } from "react";

type Candidate = {
  id: string;
  name: string;
  email: string;
};

type Skill = {
  id: string;
  name: string;
};

type Project = {
  id: string;
  name: string;
  description: string;
};

type CandidateDetails = {
  candidate: Candidate;
  skills: Skill[];
  projects: Project[];
};

type Job = {
  id: string;
  title: string;
  location: string;
  employmentType: string;
};

type Company = {
  id: string;
  name: string;
};

type JobDetails = {
  job: Job;
  company: Company;
  skills: Skill[];
};

type Recommendation = {
  job: Job;
  company: Company;
  matchingSkills: number;
};

type ProjectRecommendation = {
  job: Job;
  company: Company;
  connectedSkills: string[];
};

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export default function Home() {
  const [candidates, setCandidates] = useState<Candidate[]>([]);
  const [jobs, setJobs] = useState<JobDetails[]>([]);
  const [selectedCandidate, setSelectedCandidate] =
    useState<CandidateDetails | null>(null);

  const [recommendations, setRecommendations] = useState<Recommendation[]>(
    []
  );

  const [projectRecommendations, setProjectRecommendations] = useState<
    ProjectRecommendation[]
  >([]);

  const [loadingCandidates, setLoadingCandidates] = useState(true);
  const [loadingJobs, setLoadingJobs] = useState(true);
  const [loadingDetails, setLoadingDetails] = useState(false);

  const [error, setError] = useState("");

  useEffect(() => {
    const loadInitialData = async () => {
      try {
        setError("");

        const [candidateResponse, jobResponse] = await Promise.all([
          fetch(`${API_URL}/api/candidates`),
          fetch(`${API_URL}/api/jobs`),
        ]);

        if (!candidateResponse.ok || !jobResponse.ok) {
          throw new Error("Unable to load application data");
        }

        const candidateData = await candidateResponse.json();
        const jobData = await jobResponse.json();

        setCandidates(candidateData.data);
        setJobs(jobData.data);
      } catch (err) {
        setError("Unable to connect to the backend service.");
      } finally {
        setLoadingCandidates(false);
        setLoadingJobs(false);
      }
    };

    loadInitialData();
  }, []);

  const selectCandidate = async (candidateId: string) => {
    try {
      setLoadingDetails(true);
      setError("");

      const [candidateResponse, recommendationResponse, projectResponse] =
        await Promise.all([
          fetch(`${API_URL}/api/candidates/${candidateId}`),
          fetch(`${API_URL}/api/recommendations/${candidateId}`),
          fetch(`${API_URL}/api/recommendations/${candidateId}/projects`),
        ]);

      if (
        !candidateResponse.ok ||
        !recommendationResponse.ok ||
        !projectResponse.ok
      ) {
        throw new Error("Unable to load candidate information");
      }

      const candidateData = await candidateResponse.json();
      const recommendationData = await recommendationResponse.json();
      const projectData = await projectResponse.json();

      setSelectedCandidate(candidateData.data);
      setRecommendations(recommendationData.data);
      setProjectRecommendations(projectData.data);
    } catch (err) {
      setError("Unable to load candidate information.");
    } finally {
      setLoadingDetails(false);
    }
  };

  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <header className="border-b border-slate-800">
        <div className="mx-auto max-w-7xl px-6 py-6">
          <p className="text-sm font-medium text-cyan-400">
            CognoDB Graph Application
          </p>

          <h1 className="mt-2 text-3xl font-bold">
            Job & Skill Recommendation Graph
          </h1>

          <p className="mt-2 max-w-2xl text-slate-400">
            Explore candidates, skills, projects, jobs, companies, and graph
            based job recommendations.
          </p>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-6 py-8">
        {error && (
          <div className="mb-6 rounded-lg border border-red-800 bg-red-950/40 p-4 text-red-300">
            {error}
          </div>
        )}

        {/* Candidates */}
        <section>
          <div className="mb-4">
            <h2 className="text-xl font-semibold">Candidates</h2>

            <p className="text-sm text-slate-400">
              Select a candidate to explore their graph connections.
            </p>
          </div>

          {loadingCandidates ? (
            <div className="rounded-lg border border-slate-800 bg-slate-900 p-6 text-slate-400">
              Loading candidates...
            </div>
          ) : candidates.length === 0 ? (
            <div className="rounded-lg border border-slate-800 bg-slate-900 p-6 text-slate-400">
              No candidates available.
            </div>
          ) : (
            <div className="grid gap-4 md:grid-cols-3">
              {candidates.map((candidate) => (
                <button
                  key={candidate.id}
                  onClick={() => selectCandidate(candidate.id)}
                  className="rounded-lg border border-slate-800 bg-slate-900 p-5 text-left transition hover:border-cyan-500"
                >
                  <h3 className="text-lg font-semibold">
                    {candidate.name}
                  </h3>

                  <p className="mt-1 text-sm text-slate-400">
                    {candidate.email}
                  </p>
                </button>
              ))}
            </div>
          )}
        </section>

        {/* Candidate Details Loading */}
        {loadingDetails && (
          <div className="mt-8 rounded-lg border border-slate-800 bg-slate-900 p-6 text-slate-400">
            Loading candidate graph...
          </div>
        )}

        {/* Candidate Details + Recommendations */}
        {selectedCandidate && !loadingDetails && (
          <section className="mt-8 grid gap-6 lg:grid-cols-2">
            {/* Candidate Details */}
            <div className="rounded-lg border border-slate-800 bg-slate-900 p-6">
              <h2 className="text-xl font-semibold">
                {selectedCandidate.candidate.name}
              </h2>

              <p className="mt-1 text-sm text-slate-400">
                {selectedCandidate.candidate.email}
              </p>

              {/* Skills */}
              <div className="mt-6">
                <h3 className="font-medium">Skills</h3>

                <div className="mt-3 flex flex-wrap gap-2">
                  {selectedCandidate.skills.length === 0 ? (
                    <p className="text-sm text-slate-400">
                      No skills available.
                    </p>
                  ) : (
                    selectedCandidate.skills.map((skill) => (
                      <span
                        key={skill.id}
                        className="rounded-full bg-slate-800 px-3 py-1 text-sm"
                      >
                        {skill.name}
                      </span>
                    ))
                  )}
                </div>
              </div>

              {/* Projects */}
              <div className="mt-6">
                <h3 className="font-medium">Projects</h3>

                {selectedCandidate.projects.length === 0 ? (
                  <p className="mt-3 text-sm text-slate-400">
                    No projects available.
                  </p>
                ) : (
                  <div className="mt-3 space-y-3">
                    {selectedCandidate.projects.map((project) => (
                      <div
                        key={project.id}
                        className="rounded-md border border-slate-800 p-4"
                      >
                        <p className="font-medium">{project.name}</p>

                        <p className="mt-1 text-sm text-slate-400">
                          {project.description}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Recommended Jobs */}
            <div className="rounded-lg border border-slate-800 bg-slate-900 p-6">
              <h2 className="text-xl font-semibold">
                Recommended Jobs
              </h2>

              <p className="mt-1 text-sm text-slate-400">
                Jobs connected through matching candidate skills.
              </p>

              {recommendations.length === 0 ? (
                <p className="mt-6 text-sm text-slate-400">
                  No matching jobs found.
                </p>
              ) : (
                <div className="mt-4 space-y-3">
                  {recommendations.map((recommendation) => (
                    <div
                      key={recommendation.job.id}
                      className="rounded-md border border-slate-800 p-4"
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <h3 className="font-medium">
                            {recommendation.job.title}
                          </h3>

                          <p className="mt-1 text-sm text-slate-400">
                            {recommendation.company.name} ·{" "}
                            {recommendation.job.location}
                          </p>
                        </div>

                        <span className="rounded-full bg-cyan-950 px-3 py-1 text-xs text-cyan-300">
                          {recommendation.matchingSkills} matching skills
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </section>
        )}

        {/* Available Jobs */}
        <section className="mt-10">
          <div className="mb-4">
            <h2 className="text-xl font-semibold">Available Jobs</h2>

            <p className="text-sm text-slate-400">
              Explore jobs and their graph-connected skills and companies.
            </p>
          </div>

          {loadingJobs ? (
            <div className="rounded-lg border border-slate-800 bg-slate-900 p-6 text-slate-400">
              Loading jobs...
            </div>
          ) : jobs.length === 0 ? (
            <div className="rounded-lg border border-slate-800 bg-slate-900 p-6 text-slate-400">
              No jobs available.
            </div>
          ) : (
            <div className="grid gap-4 md:grid-cols-3">
              {jobs.map((item) => (
                <div
                  key={item.job.id}
                  className="rounded-lg border border-slate-800 bg-slate-900 p-5"
                >
                  <h3 className="text-lg font-semibold">
                    {item.job.title}
                  </h3>

                  <p className="mt-1 text-sm text-slate-400">
                    {item.company.name}
                  </p>

                  <p className="mt-3 text-sm text-slate-400">
                    {item.job.location} · {item.job.employmentType}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {item.skills.map((skill) => (
                      <span
                        key={skill.id}
                        className="rounded-full bg-slate-800 px-2.5 py-1 text-xs text-slate-300"
                      >
                        {skill.name}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Graph Relationship Explorer */}
        {selectedCandidate && !loadingDetails && (
          <section className="mt-10">
            <div className="mb-4">
              <h2 className="text-xl font-semibold">
                Graph Relationship Explorer
              </h2>

              <p className="text-sm text-slate-400">
                Follow how the selected candidate is connected to recommended
                jobs through projects and skills.
              </p>
            </div>

            {projectRecommendations.length === 0 ? (
              <div className="rounded-lg border border-slate-800 bg-slate-900 p-6 text-slate-400">
                No project-based relationships found.
              </div>
            ) : (
              <div className="space-y-6">
                {projectRecommendations.map((item, index) => (
                  <div
                    key={`${item.job.id}-${index}`}
                    className="rounded-lg border border-slate-800 bg-slate-900 p-6"
                  >
                    <div className="flex flex-col items-center gap-3 md:flex-row md:justify-center">
                      {/* Candidate */}
                      <div className="w-full rounded-lg border border-cyan-800 bg-cyan-950/30 p-4 text-center md:w-52">
                        <p className="text-xs uppercase tracking-wide text-cyan-400">
                          Candidate
                        </p>

                        <p className="mt-2 font-semibold">
                          {selectedCandidate.candidate.name}
                        </p>
                      </div>

                      <div className="text-xl text-slate-500">
                        →
                      </div>

                      {/* Project */}
                      <div className="w-full rounded-lg border border-slate-700 bg-slate-800 p-4 text-center md:w-52">
                        <p className="text-xs uppercase tracking-wide text-slate-400">
                          Project
                        </p>

                        <p className="mt-2 font-semibold">
                          {selectedCandidate.projects[0]?.name ||
                            "Project"}
                        </p>
                      </div>

                      <div className="text-xl text-slate-500">
                        →
                      </div>

                      {/* Skills */}
                      <div className="w-full rounded-lg border border-slate-700 bg-slate-800 p-4 text-center md:w-52">
                        <p className="text-xs uppercase tracking-wide text-slate-400">
                          Skill
                        </p>

                        <div className="mt-2 flex flex-wrap justify-center gap-2">
                          {item.connectedSkills.map((skill) => (
                            <span
                              key={skill}
                              className="rounded-full bg-slate-700 px-3 py-1 text-sm"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="text-xl text-slate-500">
                        →
                      </div>

                      {/* Job */}
                      <div className="w-full rounded-lg border border-emerald-800 bg-emerald-950/30 p-4 text-center md:w-52">
                        <p className="text-xs uppercase tracking-wide text-emerald-400">
                          Job
                        </p>

                        <p className="mt-2 font-semibold">
                          {item.job.title}
                        </p>
                      </div>

                      <div className="text-xl text-slate-500">
                        →
                      </div>

                      {/* Company */}
                      <div className="w-full rounded-lg border border-purple-800 bg-purple-950/30 p-4 text-center md:w-52">
                        <p className="text-xs uppercase tracking-wide text-purple-400">
                          Company
                        </p>

                        <p className="mt-2 font-semibold">
                          {item.company.name}
                        </p>
                      </div>
                    </div>

                    <div className="mt-5 border-t border-slate-800 pt-4 text-center text-sm text-slate-400">
                      Graph traversal:
                      <span className="ml-2 text-slate-300">
                        Candidate → Project → Skill → Job → Company
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}
      </div>
    </main>
  );
}