import Header from './components/Header';
import Footer from './components/Footer';
import Link from 'next/link';

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-1 max-w-4xl mx-auto w-full px-6 py-16">
        {/* Hero Section */}
        <section className="mb-16">
          <div className="space-y-6">
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 dark:text-white">
              Sam chanseyhak
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl">
              An aspiring software engineer passionate about building scalable applications and solving complex problems. Self-taught developer with expertise in modern web technologies and a commitment to continuous learning.
            </p>
            <div className="flex gap-4 pt-4">
              <Link
                href="/projects"
                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition"
              >
                View My Work
              </Link>
              <Link
                href="/about"
                className="border-2 border-gray-300 dark:border-gray-700 text-gray-900 dark:text-white px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 dark:hover:bg-gray-900 transition"
              >
                Learn More
              </Link>
            </div>
          </div>
        </section>

        {/* Featured Projects Preview */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">
            Featured Projects
          </h2>
          <div className="grid md:grid-cols-2 gap-6 mb-6">
            <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-lg p-6 hover:shadow-lg transition">
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                Project One
              </h3>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                A modern web application built with Next.js and React. Features include real-time updates and a beautiful UI.
              </p>
              <div className="flex gap-2 mb-4">
                <span className="bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-100 text-sm px-3 py-1 rounded-full">
                  Next.js
                </span>
                <span className="bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-100 text-sm px-3 py-1 rounded-full">
                  React
                </span>
                <span className="bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-100 text-sm px-3 py-1 rounded-full">
                  Tailwind
                </span>
              </div>
              <Link href="/projects" className="text-blue-600 dark:text-blue-400 hover:underline">
                View Project →
              </Link>
            </div>

            <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-lg p-6 hover:shadow-lg transition">
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                Project Two
              </h3>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                An interactive dashboard with data visualization. Built with TypeScript and modern development tools.
              </p>
              <div className="flex gap-2 mb-4">
                <span className="bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-100 text-sm px-3 py-1 rounded-full">
                  TypeScript
                </span>
                <span className="bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-100 text-sm px-3 py-1 rounded-full">
                  Node.js
                </span>
                <span className="bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-100 text-sm px-3 py-1 rounded-full">
                  Database
                </span>
              </div>
              <Link href="/projects" className="text-blue-600 dark:text-blue-400 hover:underline">
                View Project →
              </Link>
            </div>
          </div>
          <Link
            href="/projects"
            className="text-blue-600 dark:text-blue-400 hover:underline font-semibold text-lg"
          >
            See All Projects →
          </Link>
        </section>

        {/* Skills Section */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">
            Skills & Technologies
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-3">
                Frontend
              </h3>
              <ul className="space-y-2 text-gray-600 dark:text-gray-400">
                <li>React / Next.js</li>
                <li>TypeScript / JavaScript</li>
                <li>Tailwind CSS</li>
                <li>HTML5 & CSS3</li>
                <li>Responsive Design</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-3">
                Backend
              </h3>
              <ul className="space-y-2 text-gray-600 dark:text-gray-400">
                <li>Node.js / Express</li>
                <li>Python</li>
                <li>PostgreSQL / MongoDB</li>
                <li>REST APIs</li>
                <li>Authentication</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-3">
                Tools & Other
              </h3>
              <ul className="space-y-2 text-gray-600 dark:text-gray-400">
                <li>Git & GitHub</li>
                <li>VS Code</li>
                <li>NPM / Yarn</li>
                <li>Problem Solving</li>
                <li>Agile Methodologies</li>
              </ul>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-blue-600 dark:bg-blue-900 rounded-lg p-8 text-center text-white">
          <h2 className="text-3xl font-bold mb-3">Let&apos;s Work Together</h2>
          <p className="text-lg mb-6 text-blue-100">
            I&apos;m always open to new opportunities and collaborations.
          </p>
          <a
            href="mailto:chanseyhak007@gmail.com"
            className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition inline-block"
          >
            Get In Touch
          </a>
        </section>
      </main>
      <Footer />
    </>
  );
}
