import Link from "next/link";
import {
  FaCalendarAlt,
  FaTag,
  FaEdit,
  FaTrash,
  FaExclamationCircle,
} from "react-icons/fa";

export default function NoticeCard({ notice, onDelete }) {
  return (
    <div className="group relative overflow-hidden rounded-3xl bg-white border border-gray-200 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-3">

      {/* Gradient Top Border */}
      <div className="h-2 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600"></div>

      {/* Image */}

      <div className="overflow-hidden">

        {notice.image ? (
          <img
            src={notice.image}
            alt={notice.title}
            className="w-full h-56 object-cover transition-transform duration-700 group-hover:scale-110"
          />
        ) : (
          <div className="h-56 flex items-center justify-center bg-gradient-to-br from-blue-100 via-indigo-100 to-purple-100">
            <h2 className="text-5xl font-bold text-blue-600">
              📢
            </h2>
          </div>
        )}

      </div>

      {/* Content */}

      <div className="p-6">

        <div className="flex justify-between items-start gap-3">

          <h2 className="text-2xl font-bold text-gray-800 line-clamp-2">
            {notice.title}
          </h2>

          {notice.priority === "URGENT" && (
            <span className="flex items-center gap-1 bg-red-100 text-red-600 px-3 py-1 rounded-full text-xs font-bold animate-pulse whitespace-nowrap">
              <FaExclamationCircle />
              Urgent
            </span>
          )}

        </div>

        {/* Description */}

        <p className="mt-4 text-gray-600 leading-7 line-clamp-3">
          {notice.body}
        </p>

        {/* Divider */}

        <div className="border-t my-5"></div>

        {/* Details */}

        <div className="space-y-3">

          <div className="flex items-center justify-between">

            <span className="flex items-center gap-2 text-gray-500">
              <FaTag className="text-blue-600" />
              Category
            </span>

            <span className="bg-blue-100 text-blue-700 px-4 py-1 rounded-full text-sm font-semibold">
              {notice.category}
            </span>

          </div>

          <div className="flex items-center justify-between">

            <span className="flex items-center gap-2 text-gray-500">
              <FaCalendarAlt className="text-green-600" />
              Publish
            </span>

            <span className="font-medium text-gray-700">
              {new Date(notice.publishDate).toLocaleDateString("en-IN", {
                day: "numeric",
                month: "short",
                year: "numeric",
              })}
            </span>

          </div>

        </div>

        {/* Buttons */}

        <div className="grid grid-cols-2 gap-4 mt-8">

          <Link href={`/edit/${notice.id}`}>

            <button className="w-full flex justify-center items-center gap-2 py-3 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold shadow-md hover:shadow-xl hover:scale-105 transition-all duration-300">

              <FaEdit />

              Edit

            </button>

          </Link>

          <button
            onClick={() => onDelete(notice.id)}
            className="w-full flex justify-center items-center gap-2 py-3 rounded-2xl bg-gradient-to-r from-red-500 to-red-600 text-white font-semibold shadow-md hover:shadow-xl hover:scale-105 transition-all duration-300"
          >

            <FaTrash />

            Delete

          </button>

        </div>

      </div>

    </div>
  );
}