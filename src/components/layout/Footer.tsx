export function Footer() {
  return (
    <footer className="border-t border-gray-900 mt-20">
      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="flex flex-col md:flex-row justify-between items-center">
          {/* Logo */}
          <div className="mb-8 md:mb-0">
            <div className="w-12 h-12 bg-white rounded-sm flex items-center justify-center">
              <span className="text-black font-bold text-lg">AA</span>
            </div>
          </div>

          {/* Links */}
          <div className="flex space-x-8">
            <a
              href="https://github.com/alejandroalffer"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-500 hover:text-white transition-colors"
            >
              GitHub
            </a>
            <a
              href="https://linkedin.com/in/alejandroalbiol"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-500 hover:text-white transition-colors"
            >
              LinkedIn
            </a>
          </div>
        </div>
        
        <div className="mt-12 pt-8 border-t border-gray-900 text-center">
          <p className="text-gray-600">© 2024 Alejandro Albiol</p>
        </div>
      </div>
    </footer>
  );
}