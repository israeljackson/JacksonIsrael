import IJ from "/portfolio_image-crop.png"

function Hero() {
  return ( 
    <>
      <section id="home" className="grid md:grid-cols-2 sm:grid-cols-1 items-center justify-between gap-30 md:flex-wrap lg:gap-50 max-w-6xl mx-auto px-12 py-16 mt-12">
        <div className="space-y-7">
          <p className="text-lg md:text-xl">Hey, I'm Jackson 👋🏻</p>
          <h1 className="text-6xl md:text-8xl font-bold"><span className="text-green-600">Front</span>end Developer</h1>
          <p className="text-xl md:text-2xl text-gray-500">I help brands build custom web tools to improve their business functionality.</p>

          <div className="grid md:grid-cols-2 sm:grid-cols-1 items-center gap-4 font-medium md:w-xl">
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

        {/* Hero Image */}
        <div className="flex justify-center items-center">
          {/* The Outer Border Ring */}
          <div className="p-8 border border-green-500 rounded-full aspect-square flex items-center justify-center">
            
            {/* The Image Container */}
            <div className="h-64 w-64 md:h-76 md:w-76 rounded-full overflow-hidden shadow-xl border border-gray-100">
              <img
                src={IJ}
                alt="Israel Jackson"
                className="w-full h-full object-cover"
              />
            </div>

          </div>
        </div>
      </section>
    </>
   );
}

export default Hero;