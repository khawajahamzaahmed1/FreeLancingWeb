import { useState } from "react";
import toast from "react-hot-toast";

const ContactForm = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name || !form.email || !form.message) {
      toast.error("Please fill all fields!");
      return;
    }

    toast.success("Message sent successfully!");

    setForm({
      name: "",
      email: "",
      message: "",
    });
  };

  return (
    <section id="contact" className="py-20 bg-gray-50">
      <div className="max-w-4xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-gray-800 text-center mb-4">
          Contact us
        </h2>
        <p className="text-gray-600 text-center mb-12">
          Have a project in mind? Lets work together
        </p>

        <div className="grid md:grid-cols-2 gap-10">
          {/* LEFT SIDE */}
          <div>
            <h3 className="text-2xl font-semibold text-gray-800 mb-4">
              Get in touch
            </h3>
            <p className="text-gray-600 mb-4">
              We’d love to hear from you. Whether you have a question or need a
              custom quote.
            </p>

            <p className="text-gray-700 mb-2">Lahore, Pakistan</p>
            <p className="text-gray-700 mb-2">03009486654</p>
            <p className="text-gray-700 mb-2">hamzakhaw12@gmail.com</p>
          </div>

          {/* RIGHT SIDE FORM */}
          <form onSubmit={handleSubmit} className="bg-white p-8 rounded-xl shadow-md">
            <div className="mb-4">
              <input
                type="text"
                name="name"
                className="w-full p-3 border rounded-lg bg-gray-100"
                placeholder="Your name"
                value={form.name}
                onChange={handleChange}
              />
            </div>

            <div className="mb-4">
              <label className="block text-gray-700 font-medium mb-1">
                Email
              </label>
              <input
                type="email"
                name="email"
                className="w-full p-3 border rounded-lg bg-gray-100"
                placeholder="Your email"
                value={form.email}
                onChange={handleChange}
              />
            </div>

            <div className="mb-4">
              <label className="block text-gray-700 font-medium mb-1">
                Message
              </label>
              <textarea
                name="message"
                className="w-full p-3 border rounded-lg bg-gray-100"
                rows="5"
                placeholder="Your message"
                value={form.message}
                onChange={handleChange}
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;
