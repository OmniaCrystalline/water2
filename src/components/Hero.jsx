
function Hero() {
  return (
    <section className="relative bg-blue-900 text-white overflow-hidden min-h-[600px] flex items-center bg-[url(/bg3.png)] bg-left-bottom bg-cover bg-no-repeat lg:bg-center ">
      {/* Background with water effect */}
      {/* <div
        className="absolute inset-0 bg-cover bg-no-repeat bg-bottom bg-[url(/bg3.png)]"
      ></div> */}


      <div className="backdrop-blur-sm md:backdrop-blur-none relative max-w-7xl w-full mx-auto px-6 py-16 flex flex-col md:flex-row items-center gap-12 z-10">
        {/* Left side - Text content */}
        <div className="lg:w-1/2 gap-3 grid animate-fade-in-up">
          <h1 className="text-5xl md:text-6xl text-center lg:text-8xl font-barlow leading-tight bold text-bold animate-slide-in-left">
            Reliable Plumbing Services
          </h1>
          <div className='bg-gradient-to-r from-blue-800 via-blue-300 to-blue-800 opacity-50 w-full h-1 rounded-full animate-fade-in'></div>
          <p className="text-xl md:text-2xl text-blue-200 leading-relaxed text-center font-barlow pb-4 animate-fade-in-up delay-200">
            Your Trusted Local Plumber
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-5 mt-8  overflow-hidden mx-auto  animate-fade-in-up delay-300">
            <button
              className="bg-[url(/request.png)] rounded-lg w-60 h-16 bg-cover bg-center bg-no-repeat transition-all duration-300 hover:scale-110 hover:shadow-2xl hover:shadow-blue-500/50 active:scale-95 cursor-pointer">
            </button>
            <button className="bg-[url(/call.png)] rounded-lg w-60 h-16 bg-cover bg-center bg-no-repeat transition-all duration-300 hover:scale-110 hover:shadow-2xl hover:shadow-blue-500/50 active:scale-95 cursor-pointer">
            </button>
          </div>
        </div>

        {/* Right side - Plumber image */}
        <div className="flex-1 relative">

        </div>
      </div>
    </section >
  );
}

export default Hero;
