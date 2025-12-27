import Link from "next/link";

export default function Home() {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="text-center py-12">
        <h1 className="text-5xl font-bold mb-6">
          Welcome to the Relay Guide
        </h1>
        <p className="text-xl text-gray-600 dark:text-gray-400 mb-8">
          A comprehensive tutorial series for learning Relay, the GraphQL client,
          with Next.js App Router and MDX
        </p>
        <Link
          href="/tutorials"
          className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-3 rounded-lg transition-colors"
        >
          Start Learning
        </Link>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mt-12">
        <div className="border border-gray-200 dark:border-gray-700 rounded-lg p-6">
          <h2 className="text-2xl font-semibold mb-3">What is Relay?</h2>
          <p className="text-gray-600 dark:text-gray-400">
            Relay is a powerful GraphQL client for React applications. It provides
            declarative data fetching, optimistic updates, and sophisticated caching
            strategies.
          </p>
        </div>

        <div className="border border-gray-200 dark:border-gray-700 rounded-lg p-6">
          <h2 className="text-2xl font-semibold mb-3">Why Next.js App Router?</h2>
          <p className="text-gray-600 dark:text-gray-400">
            The Next.js App Router enables server components, streaming, and improved
            data fetching patterns that work seamlessly with Relay.
          </p>
        </div>

        <div className="border border-gray-200 dark:border-gray-700 rounded-lg p-6">
          <h2 className="text-2xl font-semibold mb-3">Interactive Tutorials</h2>
          <p className="text-gray-600 dark:text-gray-400">
            Learn through hands-on examples written in MDX, combining documentation
            with executable code samples.
          </p>
        </div>

        <div className="border border-gray-200 dark:border-gray-700 rounded-lg p-6">
          <h2 className="text-2xl font-semibold mb-3">Best Practices</h2>
          <p className="text-gray-600 dark:text-gray-400">
            Discover modern patterns for building scalable React applications with
            GraphQL, including pagination, mutations, and more.
          </p>
        </div>
      </div>
    </div>
  );
}
