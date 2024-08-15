import MetaComponent from "@/components/MetaComponent";
import Image from "next/image";

const projects = [
  {
    title: "Software Challenge",
    description:
      "Our own project that we developed to organize a software challenge every month.",
    imageUrl: "/software-challenge.png",
  },
  {
    title: "Learning Platform",
    description:
      "An innovative web application designed to provide better learning experience to students.",
    imageUrl: "/learning-platform.png",
  },
];

const Projects = () => {
  return (
    <>
      <MetaComponent title="Our Projects" />

      <div className="container mx-auto p-4">
        <h2 className="text-5xl font-extrabold mb-12 text-center">
          Our Projects
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-white rounded-lg shadow-lg overflow-hidden flex flex-col"
            >
              <div className="relative w-full h-48">
                <Image
                  src={project.imageUrl}
                  alt={project.title}
                  layout="fill"
                  objectFit="cover"
                  className="object-cover"
                />
              </div>
              <div className="p-6 flex-grow flex flex-col justify-end">
                <h3 className="text-2xl font-bold mb-3">{project.title}</h3>
                <p className="text-gray-700 text-base leading-relaxed">
                  {project.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default Projects;
