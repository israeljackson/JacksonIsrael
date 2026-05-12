import Title from "./Header";
function Story() {
  return ( 
    <section id="about" className="max-w-6xl mx-auto px-6 py-16 mt-8">
      <Title text="My Story"/>
      <p className="md:text-lg text-gray-600 mt-7">
        I build clean, functional web tools for Nigerian businesses that are growing faster than their current setup can handle.
      </p>

      <p className="md:text-lg text-gray-600 mt-5">
        If you're managing orders through DMs, tracking inventory on WhatsApp, or piecing together your numbers from three different 
        places, that's the exact problem I solve. Custom dashboards, order trackers, inventory tools. Built simple enough that you 
        don't need a technical background to use them, and specific enough to actually fit how your business works.
      </p>

      <p className="md:text-lg text-gray-600 mt-5">
        I'm a Computer Science student at the University of Ibadan, and I've spent the last few years building real software for real 
        problems, not just coursework. Every project I take on gets my full attention, because I understand that behind every business 
        is someone who has worked too hard to be held back by a tool that doesn't work.
      </p>

      <p className="md:text-lg text-gray-600 mt-5">
        If your business is growing and your current system is struggling to keep up, let's talk.
      </p>
    </section>
    
   );
}

export default Story;