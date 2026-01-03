"use client";
import { useState } from "react";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    volume: "",
    interest: "",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // console.log("Form submitted:", formData);
    // Handle form submission here
  };

  return (
    <div className="bg-[#fffcf9]">
      <h2 className="text-2xl font-bold text-center mb-8 text-black">
        Contact Form
      </h2>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Name and Email Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm text-gray-700 mb-2">
              Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 bg-white border border-gray-300 rounded focus:outline-none focus:border-accent text-gray-700"
              placeholder=""
            />
          </div>
          <div>
            <label className="block text-sm text-gray-700 mb-2">
              Work Email <span className="text-red-500">*</span>
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 bg-white border border-gray-300 rounded focus:outline-none focus:border-accent text-gray-700"
              placeholder=""
            />
          </div>
        </div>

        {/* Company */}
        <div>
          <label className="block text-sm text-gray-700 mb-2">
            Company <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            name="company"
            value={formData.company}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 bg-white border border-gray-300 rounded focus:outline-none focus:border-accent text-gray-700"
            placeholder=""
          />
        </div>

        {/* Annual Volume */}
        <div>
          <label className="block text-sm text-gray-700 mb-2">
            Annual Volume
          </label>
          <select
            name="volume"
            value={formData.volume}
            onChange={handleChange}
            className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:border-accent bg-white text-gray-700"
          >
            <option value="">Select volume range</option>
            <option value="0-100k">$0 - $100K</option>
            <option value="100k-500k">$100K - $500K</option>
            <option value="500k-1m">$500K - $1M</option>
            <option value="1m+">$1M+</option>
          </select>
        </div>

        {/* Interest */}
        <div>
          <label className="block text-sm text-gray-700 mb-2">Interest</label>
          <select
            name="interest"
            value={formData.interest}
            onChange={handleChange}
            className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:border-accent bg-white text-gray-700"
          >
            <option value="">Select interest area</option>
            <option value="pricing">Pricing Solutions</option>
            <option value="compliance">Compliance</option>
            <option value="integration">Integration</option>
            <option value="other">Other</option>
          </select>
        </div>

        {/* Message */}
        <div>
          <label className="block text-sm text-gray-700 mb-2">
            Message (optional)
          </label>
          <textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            rows={5}
            className="w-full px-4 py-2 bg-white border border-gray-300 rounded focus:outline-none focus:border-accent resize-none text-gray-700"
            placeholder=""
          />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="common_button_style_to_b w-full font-medium rounded-md transition duration-100 cursor-pointer"
        >
          Submit Request
        </button>
      </form>
    </div>
  );
}
