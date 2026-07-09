import { useEffect, useState } from "react";
import axios from "axios";
import { FiRefreshCw } from "react-icons/fi";
import {
  FaBell,
  FaExclamationTriangle,
  FaClipboardList,
} from "react-icons/fa";

import Navbar from "@/components/Navbar";
import NoticeCard from "@/components/NoticeCard";

export default function Home() {
  const [notices, setNotices] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchNotices = async () => {
    setLoading(true);

    try {
      const res = await axios.get("/api/notices");
      setNotices(res.data);
    } catch (error) {
      console.error(error);
      alert("Failed to load notices.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotices();
  }, []);

  const deleteNotice = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this notice?"
    );

    if (!confirmed) return;

    try {
      await axios.delete(`/api/notices/${id}`);
      fetchNotices();
    } catch (error) {
      alert("Delete Failed");
    }
  };

  const urgentCount = notices.filter(
    (item) => item.priority === "URGENT"
  ).length;

  if (loading) {
    return (
      <>
        <Navbar />

        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-100 flex flex-col justify-center items-center">

          <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>

          <p className="mt-6 text-xl text-gray-600 font-medium">
            Loading Notices...
          </p>

        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-gradient-to-br from-slate-100 via-blue-50 to-indigo-100">

        <div className="max-w-7xl mx-auto px-6 py-10">

         
          {/* Statistics */}

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">

            <div className="bg-white rounded-3xl shadow-lg p-6 flex items-center gap-5">

              <div className="bg-blue-100 p-4 rounded-full">

                <FaClipboardList className="text-3xl text-blue-600" />

              </div>

              <div>

                <h3 className="text-gray-500">
                  Total Notices
                </h3>

                <p className="text-3xl font-bold">
                  {notices.length}
                </p>

              </div>

            </div>

            <div className="bg-white rounded-3xl shadow-lg p-6 flex items-center gap-5">

              <div className="bg-red-100 p-4 rounded-full">

                <FaExclamationTriangle className="text-3xl text-red-500" />

              </div>

              <div>

                <h3 className="text-gray-500">
                  Urgent Notices
                </h3>

                <p className="text-3xl font-bold">
                  {urgentCount}
                </p>

              </div>

            </div>

            <div className="bg-white rounded-3xl shadow-lg p-6 flex items-center gap-5">

              <div className="bg-green-100 p-4 rounded-full">

                <FaBell className="text-3xl text-green-600" />

              </div>

              <div>

                <h3 className="text-gray-500">
                  General Notices
                </h3>

                <p className="text-3xl font-bold">
                  {notices.length - urgentCount}
                </p>

              </div>

            </div>

          </div>

          {/* Notice List */}

          {notices.length === 0 ? (

            <div className="bg-white rounded-3xl shadow-lg p-16 text-center">

              <div className="text-8xl mb-6">

                📭

              </div>

              <h2 className="text-4xl font-bold">

                No Notices Found

              </h2>

              <p className="mt-3 text-gray-500 text-lg">

                Click "Add Notice" to create your first notice.

              </p>

            </div>

          ) : (

            <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">

              {notices.map((notice) => (

                <NoticeCard
                  key={notice.id}
                  notice={notice}
                  onDelete={deleteNotice}
                />

              ))}

            </div>

          )}

        </div>

      </div>
    </>
  );
}