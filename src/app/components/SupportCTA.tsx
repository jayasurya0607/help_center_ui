import { Mail, Calendar } from "lucide-react";

export function SupportCTA() {
  return (
    <section className="py-16 px-6 bg-gradient-to-b from-gray-50/30 to-white">
      <div className="max-w-4xl mx-auto">
        <div className="gradient-border-card bg-white p-8 md:p-12 rounded-2xl text-center">
          <h2 className="mb-4">
            Still need help?
          </h2>
          <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
            Our team is here to support you. Get in touch with our experts for personalized assistance.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="gradient-button px-8 py-3 rounded-lg text-white flex items-center justify-center gap-2 hover:shadow-lg transition-all">
              <Mail className="w-5 h-5" />
              Contact Support
            </button>
            <button className="gradient-outline-button px-8 py-3 rounded-lg flex items-center justify-center gap-2 hover:shadow-md transition-all">
              <Calendar className="w-5 h-5" />
              Book a Demo
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
