import { useRef, useState } from "react";
import Title from "./Header";
import ProjectCard from "./ProjectCards";

function Projects() {
  const projects = [
    {
      id: 1,
      name: "InsightBoard",
      image: "/insightboard.png",
      description:
        "A modern analytics dashboard for tracking inventory, sales performance, and product insights.",
      link:"https://insightboard-psi.vercel.app/"
    },
    {
      id: 2,
      name: "Emem Didymus Portfolio",
      image: "/ed_portfolio.png",
      description:
        "A sleek developer portfolio showcasing projects, services, and personal brand identity.",
      link:"https://ed-portfolio-coral.vercel.app/"
    },
    {
      id: 3,
      name: "Ruthiana Mists & Notes",
      image: "/ruthiana.png",
      description:
        "Luxury fragrance e-commerce experience crafted for elegance and product storytelling.",
      link:"https://ruthianamists.vercel.app/"
    }
  ];

  const trackRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const scrollTo = (index) => {
    const track = trackRef.current;
    if (!track) return;

    const card = track.children[index];
    if (!card) return;

    track.scrollTo({
      left: card.offsetLeft,
      behavior: "smooth"
    });

    setActiveIndex(index);
  };

  const handleScroll = () => {
    const track = trackRef.current;
    if (!track) return;

    const cardWidth = track.children[0]?.offsetWidth + 32; // gap-8 = 32px
    const index = Math.round(track.scrollLeft / cardWidth);
    setActiveIndex(index);
  };

  return (
    <section
      id="projects"
      className="max-w-6xl mx-auto px-6 py-16 mt-8"
    >
      <Title text="Projects" />

      <div
        ref={trackRef}
        onScroll={handleScroll}
        className="flex gap-8 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-6 no-scrollbar mt-7"
      >
        {projects.map((project) => (
          <div
            key={project.id}
            className="snap-start shrink-0 w-[85vw] sm:w-[70vw] md:w-[560px]"
          >
            <ProjectCard {...project} />
          </div>
        ))}
      </div>

      <div className="flex justify-center gap-3 mt-6">
        {projects.map((_, i) => (
          <button
            key={i}
            onClick={() => scrollTo(i)}
            className={`h-2 rounded-full transition-all ${
              i === activeIndex
                ? "w-8 bg-black"
                : "w-2 bg-gray-300"
            }`}
          />
        ))}
      </div>

      <div className="flex justify-end gap-3 mt-6 mb-6">
        <button
          onClick={() => scrollTo(Math.max(0, activeIndex - 1))}
          className="w-11 h-11 rounded-full border hover:bg-black hover:text-white transition"
        >
          ‹
        </button>

        <button
          onClick={() =>
            scrollTo(
              Math.min(projects.length - 1, activeIndex + 1)
            )
          }
          className="w-11 h-11 rounded-full border hover:bg-black hover:text-white transition"
        >
          ›
        </button>
      </div>

    </section>
  );
}

export default Projects;