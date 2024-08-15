import MetaComponent from "@/components/MetaComponent";
import Image from "next/image";

const teamMembers = [
  {
    name: "Ishara Dilshan",
    role: "Co-Founder & Intern CEO",
    imageUrl: "https://picsum.photos/200",
  },
  {
    name: "Anuradha Gurusinghe",
    role: "Co-Founder",
    imageUrl: "https://picsum.photos/201",
  },
  {
    name: "Sudhara Dananjaya",
    role: "Co-Founder",
    imageUrl: "https://picsum.photos/202",
  },
  {
    name: "Minol Prageesha",
    role: "Co-Founder",
    imageUrl: "https://picsum.photos/203",
  },
  {
    name: "Thilina Dilshan",
    role: "Co-Founder",
    imageUrl: "/thilina.jpeg",
  },
];

const Team = () => {
  return (
    <>
      <MetaComponent title="Team" />
      <div className="container mx-auto p-4">
        <h2 className="text-5xl font-extrabold mb-12 text-center">
          Meet Our Team
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-16 text-center">
          {teamMembers.map((member, index) => (
            <div key={index}>
              <Image
                src={member.imageUrl}
                alt={member.name}
                width={192} // equivalent to w-48
                height={192} // equivalent to h-48
                className="mx-auto rounded-full object-cover shadow-lg"
              />
              <h3 className="text-2xl font-bold mt-6">{member.name}</h3>
              <p className="text-lg text-gray-500">{member.role}</p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default Team;
