import Graphchart from "../components/Graphchart";

const About = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white-300 via-sky-200 to-white">

      {/* ================= Section 1 ================= */}
      <section className="min-h-screen flex flex-col items-center justify-center px-6 text-center">
        <h1 className="text-4xl md:text-6xl font-bold mb-6">
          Who we are and why <br /> we&apos;re doing this
        </h1>
        <p className="text-gray-900 max-w-2xl">
          A developer-driven company focused on building fast, reliable, and modern digital experiences.
        </p>

        <div className="mt-20 grid grid-cols-1 md:grid-cols-2 gap-10 max-w-5xl">
          <div className="bg-gradient-to-b from-gray-900 to-black p-8 rounded-2xl">
            <h3 className="text-xl font-semibold mb-4 text-blue-400">
               Our Mission
            </h3>
            <p className="text-gray-400 text-sm leading-relaxed">
             Delivering high-quality, innovative, and sustainable infrastructure or software solutions while ensuring client satisfaction, integrity, and timely project delivery.
            </p>
          </div>

          <div className="bg-gradient-to-b from-gray-900 to-black p-8 rounded-2xl">
            <h3 className="text-xl font-semibold mb-4 text-blue-400">
              Our Role
            </h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              Converting requirements into useful applications through the design, development, testing, and maintenance of software systems.  Fixing bugs, working with analysts, and keeping up with emerging technology are important duties.
            </p>
          </div>
        </div>
      </section>

      {/* ================= Section 2 ================= */}
      <section className="min-h-screen flex flex-col items-center justify-center px-6 text-center">
        <h2 className="text-4xl md:text-6xl font-bold mb-8 max-w-4xl">
          We are a community of passionate people building modern, high-quality websites
        </h2>

        <div className="max-w-3xl text-gray-900 space-y-6">
          <p>
            We design and develop scalable, user-friendly web solutions.
Focused on clean code, great design, and real results.
          </p>
          <p>
            We value clean code, thoughtful design, and client satisfaction above everything else.
          </p>
        </div>
      </section>
      {/* ================= Chart Section ================= */}
<section className="min-h-screen flex items-center justify-center px-6">
  <div className="max-w-4xl w-full">
    <h2 className="text-4xl font-bold text-center mb-10">
      Our Performance Overview
    </h2>

    <Graphchart />
  </div>
</section>


      {/* ================= Section 3 ================= */}
      <section className="min-h-screen px-6 py-20">
        <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {[
            { name: "Adity Roy", role: "Co-founder" },
            { name: "Adity Roy", role: "Co-founder" },
            { name: "Adity Roy", role: "Developer" },
            { name: "Adity Roy", role: "Co-founder" },
            { name: "Adity Roy", role: "Product Owner" },
            { name: "Adity Roy", role: "Developer" },
            { name: "Adity Roy", role: "Co-founder" },
            { name: "Adity Roy", role: "Developer" },
          ].map((member, index) => (
            <div key={index} className="text-center">
              <div className="h-44 rounded-2xl bg-gradient-to-b from-gray-800 to-black flex items-center justify-center mb-4">
                <div className="h-16 w-16 rounded-full border-2 border-blue-500"></div>
              </div>
              <h4 className="font-semibold">{member.name}</h4>
              <p className="text-sm text-gray-400">{member.role}</p>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
};

export default About;



