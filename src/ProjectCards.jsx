import { CircleArrowUp } from "lucide-react";

function ProjectCard({
  image,
  name,
  description,
  link = "#"
}) {
  return (
    <div className="group rounded-[28px] bg-white border border-gray-200 overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500">

      <div className="overflow-hidden h-52 sm:h-64 md:h-80 p-4 md:p-8 bg-gray-100">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-contain object-top group-hover:scale-105 transition-transform duration-700"
        />
      </div>

      <div className="p-7">
        <div className="flex items-center gap-3">
          <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold tracking-tight">
            {name}
          </h2>

          <a
            href={link}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:scale-110 transition"
          >
            <CircleArrowUp className="w-9 h-9 rotate-45 text-black hover:text-green-500" />
          </a>
        </div>

        <p className="mt-4 text-gray-500 leading-relaxed text-base md:text-lg">
          {description}
        </p>
      </div>
    </div>
  );
}

export default ProjectCard;