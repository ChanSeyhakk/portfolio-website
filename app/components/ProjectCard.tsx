import Link from 'next/link';

interface ProjectCardProps {
  title: string;
  description: string;
  tags: string[];
  link?: string;
  github?: string;
}

export default function ProjectCard({
  title,
  description,
  tags,
  link,
  github,
}: ProjectCardProps) {
  return (
    <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-lg p-6 hover:shadow-lg dark:hover:shadow-gray-900 transition">
      <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
        {title}
      </h3>
      <p className="text-gray-600 dark:text-gray-400 mb-4">{description}</p>
      
      <div className="flex flex-wrap gap-2 mb-4">
        {tags.map((tag) => (
          <span
            key={tag}
            className="bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-100 text-sm px-3 py-1 rounded-full"
          >
            {tag}
          </span>
        ))}
      </div>

      <div className="flex gap-3">
        {link && (
          <Link
            href={link}
            target="_blank"
            className="text-blue-600 dark:text-blue-400 hover:underline"
          >
            View Project →
          </Link>
        )}
        {github && (
          <Link
            href={github}
            target="_blank"
            className="text-blue-600 dark:text-blue-400 hover:underline"
          >
            GitHub →
          </Link>
        )}
      </div>
    </div>
  );
}
