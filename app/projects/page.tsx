import Header from '../components/Header';
import Footer from '../components/Footer';
import ProjectCard from '../components/ProjectCard';

const projects = [
  {
    title: 'Portfolio Website',
    description: 'A modern, responsive portfolio website built with Next.js and Tailwind CSS. Features dark mode, smooth animations, and showcases projects and skills.',
    tags: ['Next.js', 'React', 'Tailwind CSS', 'TypeScript'],
    link: 'https://example.com/portfolio',
    github: 'https://github.com/ChanSeyhakk/portfolio',
  },
  {
    title: 'Todo Task Manager',
    description: 'A full-stack task management application with real-time updates. Users can create, edit, delete, and organize tasks with categories and due dates.',
    tags: ['React', 'Node.js', 'MongoDB', 'Express'],
    link: 'https://example.com/todo-app',
    github: 'https://github.com/ChanSeyhakk/todo-app',
  },
  {
    title: 'Weather Application',
    description: 'A weather app that displays real-time weather data using OpenWeather API. Features location search, forecasts, and beautiful weather visualizations.',
    tags: ['React', 'API Integration', 'Tailwind CSS', 'JavaScript'],
    link: 'https://example.com/weather-app',
    github: 'https://github.com/ChanSeyhakk/weather-app',
  },
  {
    title: 'E-Commerce Store',
    description: 'A simple e-commerce platform with product listings, shopping cart, and checkout functionality. Built with React and integrated with payment systems.',
    tags: ['React', 'Node.js', 'PostgreSQL', 'Stripe'],
    link: 'https://example.com/ecommerce',
    github: 'https://github.com/ChanSeyhakk/ecommerce-store',
  },
  {
    title: 'Blog Platform',
    description: 'A content management system for blogging. Features markdown support, comments, search functionality, and a clean reading interface.',
    tags: ['Next.js', 'Markdown', 'MongoDB', 'Authentication'],
    link: 'https://example.com/blog',
    github: 'https://github.com/ChanSeyhakk/blog-platform',
  },
];

export default function Projects() {
  return (
    <>
      <Header />
      <main className="flex-1 max-w-4xl mx-auto w-full px-6 py-16">
        <section>
          <h1 className="text-5xl font-bold text-gray-900 dark:text-white mb-4">
            My Projects
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 mb-12">
            A collection of projects I&apos;ve worked on. Each one represents my passion for creating quality software and solving real-world problems.
          </p>

          <div className="grid md:grid-cols-2 gap-6">
            {projects.map((project) => (
              <ProjectCard
                key={project.title}
                title={project.title}
                description={project.description}
                tags={project.tags}
                link={project.link}
                github={project.github}
              />
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
