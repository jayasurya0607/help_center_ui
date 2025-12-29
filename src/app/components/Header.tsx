import logo from "../../assets/logo_s10.png";

export function Header() {
  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-6 py-0">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <img
              src={logo}
              alt="Scribe4Me.ai"
              className="header-logo"
            />
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <a href="#" className="text-gray-700 hover:text-gray-900 transition-colors">
              Home
            </a>
            <a href="#" className="text-gray-700 hover:text-gray-900 transition-colors">
              Help Center
            </a>
            <a href="#" className="text-gray-700 hover:text-gray-900 transition-colors">
              Sign In
            </a>
            <button className="gradient-button px-6 py-2.5 rounded-lg text-white transition-all hover:shadow-lg">
              Try now – it's free
            </button>
          </nav>

          {/* Mobile menu button */}
          <button className="md:hidden gradient-button px-4 py-2 rounded-lg text-white">
            Menu
          </button>
        </div>
      </div>
    </header>
  );
}