import Header from '../components/Header';
import Footer from '../components/Footer';

export default function About() {
  return (
    <>
      <Header />
      <main className="flex-1 max-w-4xl mx-auto w-full px-6 py-16">
        <section>
          <h1 className="text-5xl font-bold text-gray-900 dark:text-white mb-8">
            About Me
          </h1>

          <div className="prose dark:prose-invert max-w-none space-y-6">
            <p className="text-lg text-gray-600 dark:text-gray-300">
              Hello! I&apos;m Sam chanseyhak, an aspiring software engineer with a passion for building web applications. 
              I&apos;m a self-taught developer who started learning to code from scratch and have been consistently 
              developing my skills through hands-on projects and continuous learning.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mt-8 mb-4">
              My Journey
            </h2>
            <p className="text-gray-600 dark:text-gray-300">
              My interest in software engineering began with a curiosity about how applications work. Since then, I&apos;ve 
              dedicated myself to self-learning and building real projects. Through online courses, documentation, and 
              practical experimentation, I&apos;ve developed a strong foundation in web development. I believe in learning 
              by doing and constantly challenging myself with new technologies.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mt-8 mb-4">
              What I Do
            </h2>
            <p className="text-gray-600 dark:text-gray-300">
              I focus on building modern web applications with clean, maintainable code. My areas of expertise include:
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-600 dark:text-gray-300">
              <li>Full-stack web development with React and Next.js</li>
              <li>Building responsive and user-friendly interfaces</li>
              <li>Backend development with Node.js and databases</li>
              <li>RESTful API design and development</li>
              <li>Problem-solving and algorithmic thinking</li>
            </ul>

            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mt-8 mb-4">
              Learning & Development
            </h2>
            <div className="space-y-6">
              <div className="border-l-4 border-blue-600 pl-4">
                <h3 className="font-bold text-lg text-gray-900 dark:text-white">Self-Taught Developer</h3>
                <p className="text-gray-600 dark:text-gray-400">2024 - Present</p>
                <p className="text-gray-600 dark:text-gray-300 mt-2">
                  Learning full-stack web development through online resources, coding challenges, and building personal projects. Focused on mastering React, Next.js, Node.js, and modern development practices.
                </p>
              </div>
              <div className="border-l-4 border-blue-600 pl-4">
                <h3 className="font-bold text-lg text-gray-900 dark:text-white">Online Courses & Resources</h3>
                <p className="text-gray-600 dark:text-gray-400">2023 - Present</p>
                <p className="text-gray-600 dark:text-gray-300 mt-2">
                  Completed courses on web development fundamentals, JavaScript, React, and database design. Continuously learning best practices and staying updated with industry trends.
                </p>
              </div>
              <div className="border-l-4 border-blue-600 pl-4">
                <h3 className="font-bold text-lg text-gray-900 dark:text-white">Project Building</h3>
                <p className="text-gray-600 dark:text-gray-400">2023 - Present</p>
                <p className="text-gray-600 dark:text-gray-300 mt-2">
                  Applying knowledge by building real-world projects. Each project helps me understand new concepts and improve my coding skills.
                </p>
              </div>
            </div>

            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mt-8 mb-4">
              Goals & Aspirations
            </h2>
            <p className="text-gray-600 dark:text-gray-300">
              My goal is to secure a position as a Software Engineer where I can contribute to meaningful projects and grow alongside experienced developers. 
              I&apos;m eager to apply my skills in a professional environment and continue learning from real-world challenges.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mt-8 mb-4">
              Let&apos;s Connect
            </h2>
            <p className="text-gray-600 dark:text-gray-300">
              I&apos;m always excited to discuss technology, collaborate on projects, or explore opportunities. Feel free to reach out!
            </p>
            <a
              href="mailto:chanseyhak007@gmail.com"
              className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition mt-4"
            >
              Send Me an Email
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
