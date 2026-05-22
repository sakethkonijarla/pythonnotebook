// App.jsx
import { useState } from "react";

const topics = [
  {
    id: 1,
    title: "How the Internet works",
    priority: "🔴 Critical",
    skip: "No — do this day 1",
    link: "https://roadmap.sh/internet",
    description:
      "Understand packets, DNS, HTTP request/response, what happens when you type a URL."
  },
  {
    id: 2,
    title: "HTTP & HTTPS",
    priority: "🔴 Critical",
    skip: "No",
    link: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Overview",
    description:
      "Focus on requests, status codes (200, 404, 500), GET vs POST."
  },
  {
    id: 3,
    title: "How browsers work",
    priority: "🟠 High",
    skip: "Read summary only",
    link: "https://web.dev/how-browsers-work",
    description:
      "HTML parsed → CSS applied → JavaScript runs → page appears."
  },
  {
    id: 4,
    title: "DNS explained",
    priority: "🔴 Critical",
    skip: "No",
    link: "https://www.cloudflare.com/learning/dns/what-is-dns/",
    description:
      "Intro + how DNS resolves. You need this before deploying anything."
  }
];

export default function App() {
  const [completed, setCompleted] = useState([]);

  const toggleComplete = (id) => {
    setCompleted((prev) =>
      prev.includes(id) ? prev.filter((t) => t !== id) : [...prev, id]
    );
  };

  const progress = Math.round((completed.length / topics.length) * 100);

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 p-6">
      {/* Header */}
      <header className="mb-8 text-center">
        <h1 className="text-4xl font-bold text-cyan-400">
          🌟 North Star Skill Stack
        </h1>
        <p className="text-gray-400 mt-2">
          Build the full loop — Foundations to AI.
        </p>
        <div className="mt-4 w-1/2 mx-auto bg-gray-700 rounded-full">
          <div
            className="bg-violet-500 h-3 rounded-full"
            style={{ width: `${progress}%` }}
          ></div>
        </div>
        <p className="mt-2">{progress}% Complete</p>
      </header>

      {/* Topics */}
      <section className="grid md:grid-cols-2 gap-6">
        {topics.map((topic) => (
          <div
            key={topic.id}
            className="bg-gray-800 p-5 rounded-lg shadow-lg hover:shadow-xl transition"
          >
            <h2 className="text-xl font-semibold text-cyan-300">
              {topic.title}
            </h2>
            <p className="mt-2 text-gray-300">{topic.description}</p>
            <p className="mt-2">
              <span className="font-bold">{topic.priority}</span> | Skip:{" "}
              {topic.skip}
            </p>
            <a
              href={topic.link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-3 text-violet-400 hover:text-violet-200"
            >
              Learn More →
            </a>
            <button
              onClick={() => toggleComplete(topic.id)}
              className={`mt-4 px-4 py-2 rounded ${
                completed.includes(topic.id)
                  ? "bg-green-600"
                  : "bg-gray-600 hover:bg-gray-500"
              }`}
            >
              {completed.includes(topic.id) ? "✅ Completed" : "Mark Complete"}
            </button>
          </div>
        ))}
      </section>
    </div>
  );
}
