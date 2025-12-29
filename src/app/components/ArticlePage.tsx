import { Clock, Info, AlertCircle, ChevronRight } from "lucide-react";

interface ArticlePageProps {
  title: string;
  onBack: () => void;
}

export function ArticlePage({ title, onBack }: ArticlePageProps) {
  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="flex gap-8">
          {/* Left Sidebar Navigation */}
          <aside className="hidden lg:block w-64 flex-shrink-0">
            <nav className="sticky top-24 space-y-1">
              <button
                onClick={onBack}
                className="w-full text-left px-4 py-2 text-gray-600 hover:text-gray-900 rounded-lg hover:bg-gray-50 transition-colors"
              >
                ← Back to Help Center
              </button>
              <div className="h-px bg-gray-200 my-4"></div>
              <div className="gradient-text-static mb-2 px-4">
                In this article
              </div>
              <a href="#section-1" className="block px-4 py-2 text-gray-600 hover:text-gray-900 rounded-lg hover:bg-gray-50 transition-colors">
                Introduction
              </a>
              <a href="#section-2" className="block px-4 py-2 gradient-text-static rounded-lg bg-gradient-to-r from-pink-50 to-purple-50 border-l-2 gradient-border">
                Step-by-Step Guide
              </a>
              <a href="#section-3" className="block px-4 py-2 text-gray-600 hover:text-gray-900 rounded-lg hover:bg-gray-50 transition-colors">
                Best Practices
              </a>
              <a href="#section-4" className="block px-4 py-2 text-gray-600 hover:text-gray-900 rounded-lg hover:bg-gray-50 transition-colors">
                Troubleshooting
              </a>
            </nav>
          </aside>

          {/* Main Content */}
          <main className="flex-1 max-w-3xl">
            {/* Back button for mobile */}
            <button
              onClick={onBack}
              className="lg:hidden mb-6 text-gray-600 hover:text-gray-900 flex items-center gap-2"
            >
              ← Back to Help Center
            </button>

            {/* Article Header */}
            <div className="mb-8">
              <h1 className="mb-4">
                {title}
              </h1>
              <div className="flex items-center gap-4 text-gray-600">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  <span>5 min read</span>
                </div>
                <span>•</span>
                <span>Last updated: December 2024</span>
              </div>
            </div>

            {/* Article Content */}
            <div className="prose prose-lg max-w-none space-y-6">
              <section id="section-1">
                <h2>Introduction</h2>
                <p className="text-gray-700 leading-relaxed">
                  This comprehensive guide will walk you through everything you need to know about {title.toLowerCase()}. 
                  Whether you're a new user or looking to optimize your workflow, you'll find step-by-step instructions and best practices.
                </p>
              </section>

              {/* Tip Callout */}
              <div className="callout-tip">
                <div className="flex gap-3">
                  <Info className="w-5 h-5 flex-shrink-0 mt-0.5" />
                  <div>
                    <div className="callout-title">Pro Tip</div>
                    <p className="callout-text">
                      For best results, ensure you're in a quiet environment and speak clearly at a normal pace. 
                      The AI performs best with clear audio input.
                    </p>
                  </div>
                </div>
              </div>

              <section id="section-2">
                <h2>Step-by-Step Guide</h2>
                <ol className="space-y-4 text-gray-700">
                  <li>
                    <strong>Step 1: Access the feature</strong>
                    <p className="mt-1">Navigate to your dashboard and locate the relevant section. Click on the main action button to begin.</p>
                  </li>
                  <li>
                    <strong>Step 2: Configure your settings</strong>
                    <p className="mt-1">Customize the settings according to your preferences. You can always adjust these later in your account settings.</p>
                  </li>
                  <li>
                    <strong>Step 3: Start using the feature</strong>
                    <p className="mt-1">Follow the on-screen prompts to complete your first task. The interface is intuitive and designed for medical professionals.</p>
                  </li>
                  <li>
                    <strong>Step 4: Review and finalize</strong>
                    <p className="mt-1">Always review the AI-generated content for accuracy before finalizing. The Hybrid Scribe option adds an extra layer of human verification.</p>
                  </li>
                </ol>
              </section>

              {/* Warning Callout */}
              <div className="callout-warning">
                <div className="flex gap-3">
                  <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                  <div>
                    <div className="callout-title">Important</div>
                    <p className="callout-text">
                      Always verify patient information and clinical details before saving to your EHR system. 
                      AI-generated content should be reviewed by a licensed healthcare provider.
                    </p>
                  </div>
                </div>
              </div>

              <section id="section-3">
                <h2>Best Practices</h2>
                <ul className="space-y-2 text-gray-700">
                  <li>Use clear, concise language when dictating</li>
                  <li>Speak medical terminology as you normally would</li>
                  <li>Review and edit AI-generated notes promptly</li>
                  <li>Utilize templates for consistency across patient encounters</li>
                  <li>Keep your audio recording device close for optimal quality</li>
                </ul>
              </section>

              <section id="section-4">
                <h2>Troubleshooting</h2>
                <p className="text-gray-700 leading-relaxed">
                  If you encounter any issues, here are some common solutions:
                </p>
                <div className="bg-gray-50 p-6 rounded-xl border border-gray-200 mt-4">
                  <h4 className="mb-3">Common Issues</h4>
                  <div className="space-y-4">
                    <div>
                      <p className="text-gray-900">
                        <strong>Issue:</strong> Audio not recording
                      </p>
                      <p className="text-gray-600 mt-1">
                        <strong>Solution:</strong> Check your browser permissions and ensure microphone access is enabled for Scribe4Me.ai
                      </p>
                    </div>
                    <div>
                      <p className="text-gray-900">
                        <strong>Issue:</strong> Transcription accuracy is low
                      </p>
                      <p className="text-gray-600 mt-1">
                        <strong>Solution:</strong> Reduce background noise and speak more clearly. Consider using the Hybrid Scribe option for improved accuracy.
                      </p>
                    </div>
                  </div>
                </div>
              </section>

              {/* Next Steps */}
              <div className="mt-12 pt-8 border-t border-gray-200">
                <h3 className="mb-4">Related Articles</h3>
                <div className="space-y-3">
                  <a href="#" className="flex items-center gap-2 text-gray-700 hover:text-purple-600 transition-colors group">
                    <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    <span>Getting started with Scribe4Me.ai</span>
                  </a>
                  <a href="#" className="flex items-center gap-2 text-gray-700 hover:text-purple-600 transition-colors group">
                    <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    <span>Understanding HIPAA compliance</span>
                  </a>
                  <a href="#" className="flex items-center gap-2 text-gray-700 hover:text-purple-600 transition-colors group">
                    <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    <span>Optimizing your dictation workflow</span>
                  </a>
                </div>
              </div>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
