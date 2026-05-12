import IJ from "/portfolio_image-crop.png"

function Hero() {
  return ( 
    <section id="home" className="grid grid-cols-1 md:grid-cols-2 items-center max-w-6xl mx-auto px-6 sm:px-12 py-16 mt-12 gap-12 md:gap-16">
  
      {/* Text — always on top on mobile */}
      <div className="space-y-6 text-center md:text-left order-2 md:order-1">
        <p className="text-lg md:text-xl">Hey, I'm Jackson 👋🏻</p>
        <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold">
          <span className="text-green-600">Front</span>end Developer
        </h1>
        <p className="text-lg md:text-xl text-gray-500">
          I help brands build custom web tools to improve their business functionality.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 font-medium justify-center md:justify-start">
          <a 
            href="#contact" 
            className="border-2 p-3 rounded-lg text-center px-6 transition-transform hover:-translate-y-1 hover:bg-blue-950 duration-200 hover:text-white"
          >
            Get In Touch
          </a>
          <a
            href="#projects"
            className="bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-lg transition text-center hover:-translate-y-1"
          >
            Browse Projects
          </a>
        </div>
      </div>

      {/* Image — shows below text on mobile */}
      <div className="flex justify-center items-center order-1 md:order-2">
        <div className="p-6 border border-green-500 rounded-full aspect-square flex items-center justify-center">
          <div className="h-52 w-52 sm:h-64 sm:w-64 md:h-72 md:w-72 rounded-full overflow-hidden shadow-xl border border-gray-100">
            <img
              src={IJ}
              alt="Israel Jackson"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>

    </section>
   );
}

export default Hero;