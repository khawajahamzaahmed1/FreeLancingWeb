const Portfolio = () => {
  return (
    <section id="portfolio" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <h2 className="text-4xl font-bold text-gray-800 mb-4">Our Portfolio</h2>
        <p className="text-gray-600 mb-12">
          Some of our recent work showcasing our expertise.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">

          <div className="rounded-xl overflow-hidden shadow hover:shadow-lg transition">
            <img
              src="https://media.istockphoto.com/id/1449490038/photo/online-shopping-and-e-commerce-technology-concept-shopper-using-computer-laptop-to-input.jpg?b=1&s=612x612&w=0&k=20&c=dtFLguRoyXUeOZsadaCbvQ8g9MdZ9vxNYhrOqFssIrc="
              className="w-full h-60 object-cover"
              alt="Project 1"
            />
            <div className="p-5">
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                Project One
              </h3>
              <p className="text-gray-600">E-commerce Website</p>
            </div>
          </div>

          <div className="rounded-xl overflow-hidden shadow hover:shadow-lg transition">
            <img
              src="https://images.pexels.com/photos/242492/pexels-photo-242492.jpeg"
              className="w-full h-60 object-cover"
              alt="Project 2"
            />
            <div className="p-5">
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                Project Two
              </h3>
              <p className="text-gray-600">Mobile Application</p>
            </div>
          </div>

          <div className="rounded-xl overflow-hidden shadow hover:shadow-lg transition">
            <img
              src="https://images.pexels.com/photos/326518/pexels-photo-326518.jpeg"
              className="w-full h-60 object-cover"
              alt="Project 3"
            />
            <div className="p-5">
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                Project Three
              </h3>
              <p className="text-gray-600">UI / UX Redesign</p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Portfolio;
