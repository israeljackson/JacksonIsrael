import { FaWhatsapp, FaInstagram, FaLinkedinIn, FaEnvelope } from "react-icons/fa";

function Footer() {
  return ( 
    <section className="bg-slate-900 pt-12 pb-25 grid grid-cols-3 px-10 gap-1">
          <div>
            <a 
              href="#" 
              className="font-medium text-xl text-wrap md:text-2xl flex flex-wrap text-white mb-2"
            >
              Jackson I<span className="text-green-400">.</span>
            </a>

            <p 
              className="text-lg text-gray-500 "
            >
              CS student. I build custom dashboards and web tools for Nigerian businesses ready to stop managing growth manually.
            </p>
          </div>
          <div>
            <h3 className="text-white text-xl mb-3">Quick Links</h3>
            <ul className="text-gray-500 space-y-3 items-center font-medium ">
              <li><a href="#home" className="hover:text-white">Home</a></li>
              <li><a href="#projects" className="hover:text-white">Projects</a></li>
              <li><a href="#about" className="hover:text-white">About</a></li>
              <li><a href="https://wa.me/+2347086928340" className="hover:text-white">Contact</a></li>
            </ul>
          </div>
          <div>
            <h3 className="text-white text-xl mb-3">Connect</h3>
            <div className=" grid grid-cols-1 md:grid-cols-4 space-x-1">
              {/* Instagram */}
              <a 
                href="https://www.instagram.com/jacksonisrael_/" 
                className="w-10 h-10 rounded-full bg-gray-700 flex items-center justify-center text-gray-300 hover:bg-white 
                hover:text-slate-900 transition-colors duration-300">
                <FaInstagram/>
              </a>
    
              {/* LinkedIn */}
              <a 
                href="https://www.linkedin.com/in/israel-jackson-6a050a344/" 
                className="w-10 h-10 rounded-full bg-gray-700 flex items-center justify-center text-gray-300 hover:bg-white 
                hover:text-slate-900 transition-colors duration-300">
                <FaLinkedinIn/>
              </a>
    
              {/* whatsapp */}
              <a 
                href="https://wa.me/+2347086928340" 
                className="w-10 h-10 rounded-full bg-gray-700 flex items-center justify-center text-gray-300 hover:bg-white 
                hover:text-slate-900 transition-colors duration-300">
                <FaWhatsapp/>
              </a>
    
              {/* Mail */}
              <a 
                href="jacksonisrael707@gmail.com" 
                className="w-10 h-10 rounded-full bg-gray-700 flex items-center justify-center text-gray-300 hover:bg-white 
                hover:text-slate-900 transition-colors duration-300">
                <FaEnvelope/>
              </a>
            </div>
          </div>
        </section>
   );
}

export default Footer;