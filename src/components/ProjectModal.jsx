import { useState } from "react";
import toast from "react-hot-toast";

export default function ProjectModal({ isOpen, onClose }) {
  const [form, setForm] = useState({
    projectType: "",
    budget: "",
    email: "",
    message: "",
  });

  if (!isOpen) return null; // modal stays hidden until opened

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.projectType || !form.budget || !form.email || !form.message) {
      toast.error("Please fill all fields!");
      return;
    }

    toast.success("Project request submitted!");

    setForm({
      projectType: "",
      budget: "",
      email: "",
      message: "",
    });

    onClose(); // close modal after submit
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex justify-center items-center px-4 z-50">
      <div className="bg-white w-full max-w-md rounded-xl shadow-xl p-6 animate-fadeIn">

        {/* Close Button */}
        <button
          onClick={onClose}
          className="text-gray-500 text-xl float-right hover:text-black"
        >
          ✕
        </button>

        <h2 className="text-2xl font-bold mb-4 text-gray-800">Start a Project</h2>

        <form onSubmit={handleSubmit}>
          <label className="block text-gray-700 mb-1">Project Type</label>
          <input
            type="text"
            name="projectType"
            placeholder="e.g., Website, App, Branding"
            className="w-full border p-3 rounded-lg bg-gray-100 mb-4"
            value={form.projectType}
            onChange={handleChange}
          />

          <label className="block text-gray-700 mb-1">Budget</label>
          <input
            type="text"
            name="budget"
            placeholder="Your Budget"
            className="w-full border p-3 rounded-lg bg-gray-100 mb-4"
            value={form.budget}
            onChange={handleChange}
          />

          <label className="block text-gray-700 mb-1">Email</label>
          <input
            type="email"
            name="email"
            placeholder="Your Email"
            className="w-full border p-3 rounded-lg bg-gray-100 mb-4"
            value={form.email}
            onChange={handleChange}
          />

          <label className="block text-gray-700 mb-1">Message</label>
          <textarea
            name="message"
            rows="4"
            placeholder="Explain your project"
            className="w-full border p-3 rounded-lg bg-gray-100 mb-4"
            value={form.message}
            onChange={handleChange}
          ></textarea>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition"
          >
            Submit Project
          </button>
        </form>
      </div>
    </div>
  );
}
