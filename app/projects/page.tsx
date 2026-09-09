'use client';

import { useEffect, useState } from 'react';
import ProjectCard from '../components/ProjectCard';
import Layout from '../components/Layout';
import { projects as fallbackProjects } from '@/lib/projects';
import { getGitHubRepos } from '@/lib/github';
import type { ProcessedRepo } from '@/lib/github';

export default function Projects() {
  const [repos, setRepos] = useState<ProcessedRepo[]>(fallbackProjects);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function fetchProjects() {
      try {
        // Fetch GitHub repos
        const githubRepos = await getGitHubRepos('ChanSeyhakk');

        // Use GitHub repos if available, otherwise use fallback
        if (githubRepos.length > 0) {
          setRepos(githubRepos);
        } else {
          // Use fallback projects if GitHub API fails
          setRepos(fallbackProjects);
        }
      } catch (err) {
        console.error('Error fetching projects:', err);
        // Use fallback projects on error
        setRepos(fallbackProjects);
        setError('Unable to load live projects from GitHub. Showing cached projects.');
      } finally {
        setLoading(false);
      }
    }

    fetchProjects();
  }, []);

  return (
    <Layout>
      <section>
        <h1 className="text-5xl font-bold text-gray-900 dark:text-white mb-4">
          My Projects
        </h1>
        <p className="text-xl text-gray-600 dark:text-gray-300 mb-12">
          A collection of projects I&apos;ve worked on. Each one represents my passion for creating quality software and solving real-world problems.
        </p>

        {error && (
          <div className="mb-6 p-4 bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-100 rounded-lg">
            {error}
          </div>
        )}

        {loading ? (
          <div className="flex justify-center items-center py-12">
            <div className="text-gray-600 dark:text-gray-400">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
              <p className="mt-4">Loading projects...</p>
            </div>
          </div>
        ) : repos.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-600 dark:text-gray-400 text-lg">
              No projects found. Check back soon!
            </p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 gap-6">
            {repos.map((project) => (
              <ProjectCard
                key={project.id}
                id={project.id}
                title={project.title}
                description={project.description}
                tags={project.tags}
                link={project.link}
                github={project.github}
              />
            ))}
          </div>
        )}
      </section>
    </Layout>
  );
}
