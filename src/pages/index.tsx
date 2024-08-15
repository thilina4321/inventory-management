import MetaComponent from "@/components/MetaComponent";
import Link from "next/link";

/* eslint-disable react/no-unescaped-entities */
const Home = () => {
  return (
    <>
      <MetaComponent title="Link Labs" />

      <div className="container mx-auto p-4">
        {/* Welcome Section */}
        <section className="mb-12 text-center bg-gradient-to-r from-blue-900 via-purple-900 to-pink-900 text-white p-8 rounded-lg shadow-lg text-center mb-16 p-16">
          <h2 className="text-5xl mb-8">Welcome to Link Labs</h2>
          <p className="text-lg">
            We are a dynamic software development team dedicated to crafting
            innovative solutions tailored to your business needs.
          </p>
        </section>

        {/* About Us Section */}
        <section className="mb-12">
          <h3 className="text-3xl font-semibold mb-4">About Us</h3>
          <p className="text-lg text-gray-700 leading-relaxed">
            At Link Labs, we specialize in delivering top-notch software
            solutions that drive success and empower businesses to achieve their
            goals. Our team of experienced developers and designers are
            passionate about creating cutting-edge applications, websites, and
            platforms that meet the unique needs of our clients.
          </p>
          <p className="text-lg text-gray-700 leading-relaxed mt-4">
            We believe in a collaborative approach, working closely with you to
            understand your vision and turn it into a reality. Whether you're
            looking to streamline your operations, enhance your online presence,
            or develop a custom solution, Link Labs has the expertise to make it
            happen.
          </p>
        </section>

        {/* Services Section */}
        <section className="mb-12">
          <h3 className="text-3xl font-semibold mb-4">Our Services</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="p-6 bg-white shadow-lg rounded-lg">
              <h4 className="text-2xl font-bold mb-2">
                Custom Software Development
              </h4>
              <p className="text-gray-700">
                Tailored software solutions designed to meet your unique
                business needs. From concept to deployment, we handle every step
                of the process.
              </p>
            </div>
            <div className="p-6 bg-white shadow-lg rounded-lg">
              <h4 className="text-2xl font-bold mb-2">
                Web & Mobile App Development
              </h4>
              <p className="text-gray-700">
                Innovative and user-friendly web and mobile applications that
                provide seamless experiences across devices.
              </p>
            </div>
            <div className="p-6 bg-white shadow-lg rounded-lg">
              <h4 className="text-2xl font-bold mb-2">UI/UX Design</h4>
              <p className="text-gray-700">
                Intuitive and visually appealing designs that ensure your
                software is not only functional but also delightful to use.
              </p>
            </div>
            <div className="p-6 bg-white shadow-lg rounded-lg">
              <h4 className="text-2xl font-bold mb-2">Cloud Solutions</h4>
              <p className="text-gray-700">
                Scalable and secure cloud-based solutions that enable your
                business to grow without limits.
              </p>
            </div>
            <div className="p-6 bg-white shadow-lg rounded-lg">
              <h4 className="text-2xl font-bold mb-2">DevOps & Automation</h4>
              <p className="text-gray-700">
                Streamline your development and deployment processes with our
                expert DevOps and automation services.
              </p>
            </div>
            <div className="p-6 bg-white shadow-lg rounded-lg">
              <h4 className="text-2xl font-bold mb-2">Technical Consulting</h4>
              <p className="text-gray-700">
                Leverage our expertise to overcome technical challenges and make
                informed decisions that drive success.
              </p>
            </div>
          </div>
        </section>

        {/* Call to Action Section */}
        <section className="bg-gradient-to-r from-blue-900 via-purple-900 to-pink-900 text-white p-8 rounded-lg shadow-lg text-center">
          <h3 className="text-3xl font-semibold mb-4">
            Let's Build Something Amazing Together
          </h3>
          <p className="text-lg mb-6">
            Ready to take your business to the next level? Contact us today to
            discuss your project and discover how we can help you achieve your
            goals.
          </p>
          <Link
            href="/contact"
            className="bg-white text-gray-800 font-bold py-2 px-4 rounded-full hover:bg-gray-200 transition"
          >
            Get in Touch
          </Link>
        </section>
      </div>
    </>
  );
};

export default Home;
