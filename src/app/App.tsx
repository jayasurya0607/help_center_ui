import { useState } from "react";
import { Header } from "./components/Header";
import { HeroSection } from "./components/HeroSection";
import { HelpCategories } from "./components/HelpCategories";
import { PopularArticles } from "./components/PopularArticles";
import { SupportCTA } from "./components/SupportCTA";
import { Footer } from "./components/Footer";
import { ArticlePage } from "./components/ArticlePage";

export default function App() {
  const [currentView, setCurrentView] = useState<"home" | "article">("home");
  const [selectedArticle, setSelectedArticle] = useState<string>("");
  const [selectedCategory, setSelectedCategory] = useState<string>("");

  const handleArticleClick = (title: string) => {
    setSelectedArticle(title);
    setCurrentView("article");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleCategoryClick = (category: string) => {
    setSelectedCategory(category);
    const articleTitle = `Getting started with ${category}`;
    handleArticleClick(articleTitle);
  };

  const handleBackToHome = () => {
    setCurrentView("home");
    setSelectedCategory("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSearch = (query: string) => {
    console.log("Searching for:", query);
    // Search functionality would be implemented here
  };

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {currentView === "home" ? (
        <>
          <HeroSection onSearch={handleSearch} />
          <HelpCategories onCategoryClick={handleCategoryClick} selectedCategory={selectedCategory} />
          <PopularArticles onArticleClick={handleArticleClick} />
          <SupportCTA />
          <Footer />
        </>
      ) : (
        <>
          <ArticlePage title={selectedArticle} onBack={handleBackToHome} />
          <SupportCTA />
          <Footer />
        </>
      )}
    </div>
  );
}