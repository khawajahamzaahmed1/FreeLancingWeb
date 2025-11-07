const Services = () => {
  return (
    <section id="services" className="py-16 px-6 bg-white">
      <div className="max-w-6xl mx-auto text-center">

        {/* MAIN HEADING */}
        <h2 className="text-4xl font-bold mb-8 text-black">
          Our Services
        </h2>

        <div className="grid md:grid-cols-3 gap-8">

          <div className="p-8 border rounded-xl shadow text-center">
            <h3 className="text-2xl font-semibold mb-4 text-black">
              Web Development
            </h3>
            <p className="text-gray-600"> We build beautiful, fast, and scalable web applications for businesses.</p>
          </div>

          <div className="p-8 border rounded-xl shadow text-center">
            <h3 className="text-2xl font-semibold mb-4 text-black">
              Mobile Apps
            </h3>
            <p className="text-gray-600"> Custom mobile apps for Android and iOS with smooth UI and excellent performance.</p>
          </div>

          <div className="p-8 border rounded-xl shadow text-center">
            <h3 className="text-2xl font-semibold mb-4 text-black">
              UI/UX Design
            </h3>
            <p className="text-gray-600">Modern, user-friendly interfaces designed for the best customer experience</p>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Services;
