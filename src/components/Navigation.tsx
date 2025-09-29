'use client';

export function Navigation() {
  return (
    <nav className="fixed top-0 w-full bg-black/90 backdrop-blur-sm z-50">
      <div className="max-w-6xl mx-auto px-6 py-4">
        <div className="flex justify-between items-center">
          <div className="text-white font-medium">AA</div>
          <div className="flex space-x-6">
            <a href="#projects" className="text-gray-400 hover:text-white transition-colors">
              Work
            </a>
            <a href="mailto:albiolsafontalejandro@gmail.com" className="text-gray-400 hover:text-white transition-colors">
              Contact
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}