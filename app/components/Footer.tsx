import Link from 'next/link';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-50 dark:bg-black border-t border-gray-200 dark:border-gray-800 mt-16">
      <div className="max-w-4xl mx-auto px-6 py-12">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="font-semibold text-gray-900 dark:text-white mb-3">
              Navigation
            </h3>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition">
                  About
                </Link>
              </li>
              <li>
                <Link href="/projects" className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition">
                  Projects
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-gray-900 dark:text-white mb-3">
              Connect
            </h3>
            <ul className="space-y-2">
              <li>
                <a href="https://github.com/ChanSeyhakk" className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition">
                  GitHub
                </a>
              </li>
              <li>
                <a href="https://www.linkedin.com/in/chanseyhak-sam-98172a3b0/" className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition">
                  LinkedIn
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-gray-900 dark:text-white mb-3">
              Contact
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              <a href="mailto:chanseyhak007@gmail.com" className="hover:text-gray-900 dark:hover:text-white transition">
                chanseyhak007@gmail.com
              </a>
            </p>
          </div>
        </div>

        <div className="border-t border-gray-200 dark:border-gray-800 pt-8 text-center text-gray-600 dark:text-gray-400">
          <p>&copy; {currentYear} Sam chanseyhak. All rights reserved.</p>
          <p className="mt-2">
            Built with <Link href="https://nextjs.org/" className="text-blue-600 dark:text-blue-400 hover:underline">Next.js</Link> and <Link href="https://tailwindcss.com/" className="text-blue-600 dark:text-blue-400 hover:underline">Tailwind CSS</Link>.
          </p>
        </div>
      </div>
    </footer>
  );
}
