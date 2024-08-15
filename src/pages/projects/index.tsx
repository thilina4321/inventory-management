import MetaComponent from "@/components/MetaComponent";
import Image from "next/image";

const projects = [
  {
    title: "Software Challenge",
    description:
      "Our own project that we developed to organize a software challenge in every month.",
    imageUrl: "/software-challenge.png",
  },
  {
    title: "Project Beta",
    description:
      "An innovative mobile application designed to streamline daily tasks.",
    imageUrl: "https://picsum.photos/400/300?random=2",
  },
  {
    title: "Project Gamma",
    description:
      "A cloud-based solution offering seamless integration and scalability.",
    imageUrl: "https://picsum.photos/400/300?random=3",
  },
  {
    title: "Project Delta",
    description:
      "A user-friendly e-commerce platform with robust security features.",
    imageUrl: "https://picsum.photos/400/300?random=4",
  },
  {
    title: "Project Epsilon",
    description:
      "A next-gen social networking app focused on privacy and connections.",
    imageUrl: "https://picsum.photos/400/300?random=5",
  },
  {
    title: "Project Zeta",
    description:
      "An advanced CRM tool that enhances customer relationships and sales.",
    imageUrl: "https://picsum.photos/400/300?random=6",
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
              className="bg-white rounded-lg shadow-lg overflow-hidden"
            >
              <Image
                src={project.imageUrl}
                alt={project.title}
                width={400}
                height={300}
                className="object-cover"
              />
              <div className="p-6">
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
