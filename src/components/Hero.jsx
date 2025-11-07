import { useState } from "react";
import toast from "react-hot-toast";

export default function Hero() {
  const [showModal, setShowModal] = useState(false);

  // ✅ Handle form submission inside modal
  const handleProjectSubmit = (e) => {
    e.preventDefault();
    toast.success("Project request submitted!");
    setShowModal(false);
  };

  return (
    <section
      id="home"
      className="w-full h-screen flex flex-col justify-center items-center text-center bg-gray-100 px-6"
    >
      <h1 className="text-5xl font-bold text-gray-900 mb-4">
        We Build Modern Digital Experiences
      </h1>
      <p className="text-gray-700 max-w-2xl mb-8">
        From websites to mobile apps — We craft beautiful and functional
        solutions for your business.
      </p>

      {/* ✅ Start a project button opens modal */}
      <button
        onClick={() => setShowModal(true)}
        className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition"
      >
        Start a Project
      </button>

      {/* ✅ MODAL POPUP */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50 animate-fadeIn">

          <div className="bg-white p-6 rounded-xl shadow-lg w-96">
            <h2 className="text-xl font-bold mb-4">Start a Project</h2>

            <form onSubmit={handleProjectSubmit}>
              <input
                type="text"
                className="w-full mb-3 p-3 border rounded-lg bg-gray-100"
                placeholder="Project type (Website, App, UI/UX)"
                required
              />

              <textarea
                className="w-full mb-3 p-3 border rounded-lg bg-gray-100"
                rows="4"
                placeholder="Describe your project..."
                required
              ></textarea>

              <button
                type="submit"
                className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
              >
                Submit
              </button>
            </form>

            <button
              onClick={() => setShowModal(false)}
              className="mt-3 w-full bg-gray-200 py-2 rounded-lg hover:bg-gray-300 transition"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
