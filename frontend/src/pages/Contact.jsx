import { useState } from "react";
import Navbar from "../components/Navbar";
import { API_URL } from "../config";

function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setStatus("");
    setLoading(true);

    try {
      const res = await fetch(`${API_URL}/api/messages`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();

      if (!res.ok) {
        setError(data.message);
      } else {
        setStatus("Thank you! Your message has been sent. We will reply soon.");
        setForm({ name: "", email: "", subject: "", message: "" });
      }
    } catch (err) {
      setError("Server se connect nahi ho paya");
    }
    setLoading(false);
  };

  const inputClass =
    "w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-orange-300";

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="max-w-5xl mx-auto px-6 py-10">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Contact Us</h1>
        <p className="text-gray-500 mb-8">
          Have a question about an order or a product? Send us a message.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <form
            onSubmit={handleSubmit}
            className="md:col-span-2 bg-white rounded-2xl shadow-sm p-6 space-y-4"
          >
            {status && (
              <p className="bg-green-50 text-green-700 text-sm rounded-lg px-4 py-3">
                {status}
              </p>
            )}
            {error && (
              <p className="bg-red-50 text-red-600 text-sm rounded-lg px-4 py-3">
                {error}
              </p>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                name="name"
                placeholder="Your name"
                value={form.name}
                onChange={handleChange}
                className={inputClass}
                required
              />
              <input
                name="email"
                type="email"
                placeholder="Your email"
                value={form.email}
                onChange={handleChange}
                className={inputClass}
                required
              />
            </div>
            <input
              name="subject"
              placeholder="Subject"
              value={form.subject}
              onChange={handleChange}
              className={inputClass}
              required
            />
            <textarea
              name="message"
              rows="5"
              placeholder="Your message"
              value={form.message}
              onChange={handleChange}
              className={inputClass}
              maxLength={2000}
              required
            />
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-full text-white font-semibold bg-gradient-to-r from-purple-600 via-pink-500 to-orange-400 hover:opacity-90 transition disabled:opacity-50"
            >
              {loading ? "Sending..." : "Send Message"}
            </button>
          </form>

          <div className="bg-white rounded-2xl shadow-sm p-6 h-fit text-sm text-gray-700 space-y-4">
            <div>
              <p className="font-bold text-gray-900">Email</p>
              <p>support@shopstudio.com</p>
            </div>
            <div>
              <p className="font-bold text-gray-900">Phone</p>
              <p>+92 300 0000000</p>
            </div>
            <div>
              <p className="font-bold text-gray-900">Support Hours</p>
              <p>Monday to Saturday, 10am to 6pm</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact;