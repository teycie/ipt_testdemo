import React from "react";

function Contact() {
  return (
    <div className="max-w-xl mx-auto p-10 bg-white shadow rounded-lg">
      <h2 className="text-3xl font-bold text-purple-700 mb-4">Contact Us</h2>
      <form className="space-y-4">
        <input
          type="text"
          placeholder="Your Name"
          className="w-full border p-3 rounded"
        />
        <input
          type="email"
          placeholder="Your Email"
          className="w-full border p-3 rounded"
        />
        <textarea
          placeholder="Your Message"
          className="w-full border p-3 rounded"
        ></textarea>
        <button className="bg-purple-700 text-white px-6 py-3 rounded-lg hover:bg-purple-500">
          Send Message
        </button>
      </form>
    </div>
  );
}

export default Contact;
