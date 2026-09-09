'use client';

import { FormEvent, useState } from 'react';
import Layout from '../components/Layout';

export default function Contact() {
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<{
    type: 'success' | 'error' | null;
    message: string;
  }>({ type: null, message: '' });

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setStatus({ type: null, message: '' });

    const formData = new FormData(e.currentTarget);
    const data = {
      name: formData.get('Name'),
      email: formData.get('Email'),
      message: formData.get('Message'),
    };

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        setStatus({
          type: 'success',
          message: '✅ Message sent successfully! I\'ll get back to you soon.',
        });
        e.currentTarget.reset();
      } else {
        const errorData = await response.json();
        setStatus({
          type: 'error',
          message: `❌ ${errorData.error || 'Failed to send message'}`,
        });
      }
    } catch {
      setStatus({
        type: 'error',
        message: '❌ Error sending message. Please try again later.',
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <Layout>
      <section className="mb-12">
        <p className="text-sm font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400 mb-3">
          Start a conversation
        </p>
        <h1 className="text-5xl font-bold text-gray-900 dark:text-white mb-4">
          Let&apos;s build something useful.
        </h1>
        <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl">
          Have a project in mind, a question, or an opportunity to share? Send me a message and I&apos;ll get back to you as soon as I can.
        </p>
      </section>

      <div className="grid gap-10 md:grid-cols-[1.4fr_0.8fr] items-start">
        <form
          onSubmit={handleSubmit}
          className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-lg p-6 md:p-8 space-y-6"
        >
          <div>
            <label htmlFor="name" className="block text-sm font-semibold text-gray-900 dark:text-white mb-2">
              Your name
            </label>
            <input
              id="name"
              name="Name"
              type="text"
              required
              autoComplete="name"
              className="w-full rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-950 px-4 py-3 text-gray-900 dark:text-white outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20"
            />
          </div>

          <div>
            <label htmlFor="email" className="block text-sm font-semibold text-gray-900 dark:text-white mb-2">
              Email address
            </label>
            <input
              id="email"
              name="Email"
              type="email"
              required
              autoComplete="email"
              className="w-full rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-950 px-4 py-3 text-gray-900 dark:text-white outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20"
            />
          </div>

          <div>
            <label htmlFor="message" className="block text-sm font-semibold text-gray-900 dark:text-white mb-2">
              Message
            </label>
            <textarea
              id="message"
              name="Message"
              required
              rows={6}
              className="w-full resize-y rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-950 px-4 py-3 text-gray-900 dark:text-white outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20"
            />
          </div>

          {status.type && (
            <div
              className={`p-4 rounded-lg ${
                status.type === 'success'
                  ? 'bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-100'
                  : 'bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-100'
              }`}
            >
              {status.message}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-blue-600 focus:ring-offset-2 dark:focus:ring-offset-gray-900"
          >
            {loading ? 'Sending...' : 'Send Message'}
          </button>
        </form>

        <aside className="space-y-8">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
              Prefer email?
            </h2>
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              You can reach me directly at the address below. I&apos;m open to talking through ideas, collaborations, and junior software engineering opportunities.
            </p>
            <a
              href="mailto:chanseyhak007@gmail.com"
              className="break-all text-blue-600 dark:text-blue-400 font-semibold hover:underline"
            >
              chanseyhak007@gmail.com
            </a>
          </div>

          <div className="border-t border-gray-200 dark:border-gray-800 pt-8">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
              Find me online
            </h2>
            <div className="flex flex-col items-start gap-3">
              <a
                href="https://github.com/ChanSeyhakk"
                className="text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition"
              >
                GitHub <span aria-hidden="true">-&gt;</span>
              </a>
              <a
                href="https://www.linkedin.com/in/chanseyhak-sam-98172a3b0/"
                className="text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition"
              >
                LinkedIn <span aria-hidden="true">-&gt;</span>
              </a>
            </div>
          </div>
        </aside>
      </div>
    </Layout>
  );
}
