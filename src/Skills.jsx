import Title from "./Header";
function Skills() {
  return ( 
    <section className="max-w-6xl mx-auto px-6 py-16 mt-8">
      <Title text={"Skills"}/>
      <div className="grid grid-cols-2 md:grid-cols-4 mt-7 mb-12">
          <div className=" mb-12">
            <h1 className="font-bold text-xl md:text-3xl mb-3">Web Design</h1>
            <ul className="md:text-xl">
              <li>UI/UX Design</li>
              <li>Responsive Design</li>
              <li>WireFraming</li>
              <li>User Research</li>
            </ul>
          </div>

           <div>
            <h1 className="font-bold text-xl md:text-3xl mb-3">Frontend</h1>
            <ul className="md:text-xl">
              <li>JavaScript</li>
              <li>React</li>
              <li>Talwind</li>
              <li>NextJS</li>
            </ul>
          </div>

           <div>
            <h1 className="font-bold text-xl md:text-3xl mb-3">Backend</h1>
            <ul className="md:text-xl">
              <li>Express</li>
              <li>NodeJS</li>
              <li>MongoDB</li>
              <li>Supabase</li>
            </ul>
          </div>

           <div>
            <h1 className="font-bold text-xl md:text-3xl mb-3">Soft Skills</h1>
            <ul className="md:text-xl">
              <li>Effective Communication</li>
              <li>Collaboration</li>
              <li>Leadership</li>
              <li>Commitment</li>
            </ul>
          </div>
      </div>
    </section>
   );
}

export default Skills;