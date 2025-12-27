import Link from "next/link";

const tutorials = [
  {
    id: "01-getting-started",
    title: "Getting Started with Relay",
    description: "Learn the basics of Relay and set up your first project",
    level: "Beginner",
  },
  {
    id: "02-fragments",
    title: "Understanding Fragments",
    description: "Master fragment composition and data masking in Relay",
    level: "Beginner",
  },
  {
    id: "03-queries",
    title: "Queries and Data Fetching",
    description: "Learn how to fetch data with Relay queries",
    level: "Intermediate",
  },
  {
    id: "04-mutations",
    title: "Mutations and Updates",
    description: "Handle data modifications and optimistic updates",
    level: "Intermediate",
  },
  {
    id: "05-pagination",
    title: "Pagination Patterns",
    description: "Implement cursor-based and offset pagination",
    level: "Advanced",
  },
];

export default function TutorialsPage() {
  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-4xl font-bold mb-8">Relay Tutorials</h1>
      <p className="text-lg text-gray-600 dark:text-gray-400 mb-8">
        Follow these tutorials to master Relay with Next.js App Router. Each tutorial
        builds on the previous one, so we recommend following them in order.
      </p>

      <div className="space-y-4">
        {tutorials.map((tutorial) => (
          <Link
            key={tutorial.id}
            href={`/tutorials/${tutorial.id}`}
            className="block border border-gray-200 dark:border-gray-700 rounded-lg p-6 hover:border-blue-500 dark:hover:border-blue-500 transition-colors"
          >
            <div className="flex items-start justify-between">
              <div className="flex-grow">
                <h2 className="text-2xl font-semibold mb-2">{tutorial.title}</h2>
                <p className="text-gray-600 dark:text-gray-400 mb-3">
                  {tutorial.description}
                </p>
              </div>
              <span className="ml-4 px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 text-sm rounded-full whitespace-nowrap">
                {tutorial.level}
              </span>
            </div>
          </Link>
        ))}
      </div>

      <div className="mt-12 p-6 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
        <h3 className="text-xl font-semibold mb-2">Prerequisites</h3>
        <ul className="list-disc list-inside space-y-2 text-gray-700 dark:text-gray-300">
          <li>Basic knowledge of React and TypeScript</li>
          <li>Understanding of GraphQL fundamentals</li>
          <li>Familiarity with Next.js (helpful but not required)</li>
        </ul>
      </div>
    </div>
  );
}
