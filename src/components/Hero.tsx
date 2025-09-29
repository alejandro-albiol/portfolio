export function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center pt-20">
      <div className="text-center max-w-4xl mx-auto px-6">
        {/* Profile Image Placeholder */}
        <div className="mb-8 mx-auto">
          <div className="w-32 h-32 md:w-40 md:h-40 mx-auto rounded-full bg-gradient-to-br from-gray-700 to-gray-800 border-2 border-gray-600 flex items-center justify-center">
            <div className="text-4xl md:text-5xl font-light text-gray-400">AA</div>
          </div>
        </div>
        
        <h1 className="text-6xl md:text-8xl font-light mb-8 text-white">
          Alejandro Albiol
        </h1>
        <p className="text-xl md:text-2xl text-gray-400 mb-6">
          Computer Science Student & Web Developer
        </p>
        <p className="text-lg text-gray-500 max-w-2xl mx-auto">
          Certified web developer with expertise in modern technologies. Exploring AI development for innovative solutions while building scalable applications.
        </p>
      </div>
    </section>
  );
}