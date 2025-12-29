import { BookOpen, FileText, Mic, FileCheck, Puzzle, Users, CreditCard, Shield, HelpCircle } from "lucide-react";

interface CategoryCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  onClick: () => void;
  isSelected: boolean;
}

function CategoryCard({ icon, title, description, onClick, isSelected }: CategoryCardProps) {
  return (
    <button
      onClick={onClick}
      className={`bg-white p-6 rounded-2xl border-2 shadow-sm hover:shadow-md transition-all text-left group ${
        isSelected 
          ? 'border-transparent gradient-border-selected ring-2 gradient-ring-selected' 
          : 'border-gray-100 hover:border-transparent hover:ring-2 gradient-ring-hover'
      }`}
    >
      <div className="gradient-icon mb-4">
        {icon}
      </div>
      <h3 className="mb-2">
        {title}
      </h3>
      <p className="text-gray-600">
        {description}
      </p>
    </button>
  );
}

interface HelpCategoriesProps {
  onCategoryClick: (category: string) => void;
  selectedCategory?: string;
}

export function HelpCategories({ onCategoryClick, selectedCategory }: HelpCategoriesProps) {
  const categories = [
    {
      icon: <BookOpen className="w-6 h-6" />,
      title: "Powered by Scribe4Me AI",
      description: "Learn the basics and set up your account",
    },
    {
      icon: <FileText className="w-6 h-6" />,
      title: "Technical Support & FAQ",
      description: "Master the AI-powered documentation features",
    },
    {
      icon: <FileCheck className="w-6 h-6" />,
      title: "Your Privacy and Security",
      description: "Create structured medical documentation",
    },
    {
      icon: <Mic className="w-6 h-6" />,
      title: "Why Scribe4Me AI?",
      description: "Record and transcribe patient encounters",
    },
    {
      icon: <Puzzle className="w-6 h-6" />,
      title: "Start Scribing",
      description: "Connect with your existing systems",
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: "Scribe4Me Evolution",
      description: "Combine AI precision with human expertise",
    },
    {
      icon: <CreditCard className="w-6 h-6" />,
      title: "Manage Your Workspace",
      description: "Manage your subscription and payments",
    },

  ];

  return (
    <section className="py-8 px-6 bg-gradient-to-b from-white to-gray-50/30">
      <div className="max-w-7xl mx-auto">
        <h2 className="mb-8 text-center">
          Browse by Category
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category, index) => (
            <CategoryCard
              key={index}
              {...category}
              onClick={() => onCategoryClick(category.title)}
              isSelected={selectedCategory === category.title}
            />
          ))}
        </div>
      </div>
    </section>
  );
}