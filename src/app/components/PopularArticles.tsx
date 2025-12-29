import { ChevronRight } from "lucide-react";

interface PopularArticlesProps {
  onArticleClick: (articleTitle: string) => void;
}

export function PopularArticles({ onArticleClick }: PopularArticlesProps) {
  const articles = [
    "How to create your first AI-generated SOAP note",
    "How Scribe4Me.ai records patient encounters",
    "Understanding Hybrid Scribe accuracy",
    "HIPAA compliance and data security explained",
    "Fixing audio recording issues",
    "Integrating with your EHR system",
    "Best practices for dictation quality",
    "Managing your subscription and billing",
  ];

  return (
    <section className="py-16 px-6 bg-white">
      <div className="max-w-4xl mx-auto">
        <h2 className="mb-8">
          Popular Articles
        </h2>
        <div className="space-y-3">
          {articles.map((article, index) => (
            <button
              key={index}
              onClick={() => onArticleClick(article)}
              className="w-full flex items-center justify-between p-4 rounded-lg border border-gray-100 hover:border-transparent hover:shadow-md transition-all group text-left gradient-ring-hover"
            >
              <span className="gradient-text-hover">
                {article}
              </span>
              <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-purple-600 transition-colors" />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
