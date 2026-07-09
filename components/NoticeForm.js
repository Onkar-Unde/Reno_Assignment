import { useState } from "react";
import {
  FaHeading,
  FaAlignLeft,
  FaListAlt,
  FaExclamationTriangle,
  FaCalendarAlt,
  FaImage,
  FaSave,
  FaChevronDown,
} from "react-icons/fa";

export default function NoticeForm({
  initialData = {},
  onSubmit,
}) {
  const [form, setForm] = useState({
    title: initialData.title || "",
    body: initialData.body || "",
    category: initialData.category || "General",
    priority: initialData.priority || "Normal",
    publishDate: initialData.publishDate
      ? initialData.publishDate.substring(0, 10)
      : "",
    image: initialData.image || "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="max-w-3xl mx-auto">

      <div className="bg-white/95 backdrop-blur-lg border border-gray-200 rounded-[30px] shadow-[0_20px_60px_rgba(0,0,0,0.08)] overflow-hidden">

        {/* Header */}

        <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 px-8 py-6">

          <h2 className="text-3xl font-bold text-white">
            Create Notice
          </h2>

          <p className="text-blue-100 mt-2">
            Fill in the details below to publish a notice.
          </p>

        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            onSubmit(form);
          }}
          className="p-8 space-y-6"
        >

          {/* Title */}

          <div>

            <label className="flex items-center gap-2 text-gray-700 font-semibold mb-2">
              <FaHeading className="text-blue-600" />
              Notice Title
            </label>

            <input
              type="text"
              name="title"
              value={form.title}
              onChange={handleChange}
              placeholder="Enter Notice Title"
              className="w-full px-5 py-3 bg-gray-50 text-gray-800 text-base font-medium border border-gray-300 rounded-2xl shadow-sm placeholder:text-gray-400 transition-all duration-300 focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-100 outline-none"
              required
            />

          </div>

          {/* Body */}

          <div>

            <label className="flex items-center gap-2 text-gray-700 font-semibold mb-2">
              <FaAlignLeft className="text-blue-600" />
              Description
            </label>

            <textarea
              rows="5"
              name="body"
              value={form.body}
              onChange={handleChange}
              placeholder="Write notice details..."
              className="w-full px-5 py-3 bg-gray-50 text-gray-800 text-base font-medium border border-gray-300 rounded-2xl shadow-sm placeholder:text-gray-400 transition-all duration-300 focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-100 outline-none"
              required
            />

          </div>

          {/* Category & Priority */}

          <div className="grid md:grid-cols-2 gap-6">

            <div>

              <label className="flex items-center gap-2 text-gray-700 font-semibold mb-2">
                <FaListAlt className="text-blue-600" />
                Category
              </label>

              <select
                name="category"
                value={form.category}
                onChange={handleChange}
                className="appearance-none w-full px-5 py-3 bg-gray-50 text-gray-800 text-base font-medium border border-gray-300 rounded-2xl shadow-sm cursor-pointer transition-all duration-300 focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-100 outline-none"
              >
                <option value="General">General</option>
                <option value="Exam">Exam</option>
                <option value="Event">Event</option>
              </select>
               <FaChevronDown className="pointer-events-none absolute right-5 top-1/2 -translate-y-1/2 text-gray-500" />
            </div>

            <div>

              <label className="flex items-center gap-2 text-gray-700 font-semibold mb-2">
                <FaExclamationTriangle className="text-red-500" />
                Priority
              </label>

              <select
                name="priority"
                value={form.priority}
                onChange={handleChange}
                className="appearance-none w-full px-5 py-3 bg-gray-50 text-gray-800 text-base font-medium border border-gray-300 rounded-2xl shadow-sm cursor-pointer transition-all duration-300 focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-100 outline-none"
              >
                <option value="Normal">Normal</option>
                <option value="Urgent">Urgent</option>
              </select>
               <FaChevronDown className="pointer-events-none absolute right-5 top-1/2 -translate-y-1/2 text-gray-500" />
            </div>

          </div>

          {/* Publish Date */}

          <div>

            <label className="flex items-center gap-2 text-gray-700 font-semibold mb-2">
              <FaCalendarAlt className="text-green-600" />
              Publish Date
            </label>

            <input
              type="date"
              name="publishDate"
              value={form.publishDate}
              onChange={handleChange}
              className="w-full px-5 py-3 bg-gray-50 text-gray-800 text-base font-medium border border-gray-300 rounded-2xl shadow-sm placeholder:text-gray-400 transition-all duration-300 focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-100 outline-none cursor-pointer"
              required
            />

          </div>

          {/* Image */}

          <div>

            <label className="flex items-center gap-2 text-gray-700 font-semibold mb-2">
              <FaImage className="text-purple-600" />
              Image URL (Optional)
            </label>

            <input
              type="text"
              name="image"
              value={form.image}
              onChange={handleChange}
              placeholder="https://example.com/image.jpg"
              className="w-full px-5 py-3 bg-gray-50 text-gray-800 text-base font-medium border border-gray-300 rounded-2xl shadow-sm placeholder:text-gray-400 transition-all duration-300 focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-100 outline-none"
            />

          </div>

          {/* Preview */}

          {form.image && (
            <div>

              <p className="font-semibold text-gray-600 mb-3">
                Image Preview
              </p>

              <img
                src={form.image}
                alt="Preview"
                className="w-full h-60 object-cover rounded-2xl border shadow"
              />

            </div>
          )}

          {/* Button */}

          <button
            type="submit"
            className="w-full flex justify-center items-center gap-3 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 hover:from-indigo-600 hover:to-blue-600 text-white py-4 rounded-2xl text-lg font-bold shadow-lg hover:shadow-2xl transition duration-300 hover:-translate-y-1"
          >
            <FaSave />
            Save Notice
          </button>

        </form>

      </div>

    </div>
  );
}