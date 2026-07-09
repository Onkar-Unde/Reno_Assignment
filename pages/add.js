import axios from "axios";
import { useRouter } from "next/router";
import { FaPlusCircle } from "react-icons/fa";

import Navbar from "../components/Navbar";
import NoticeForm from "../components/NoticeForm";

export default function AddNotice() {
  const router = useRouter();

  const saveNotice = async (data) => {
    try {
      await axios.post("/api/notices", data);
      alert("Notice Added Successfully!");
      router.push("/");
    } catch (error) {
      alert(error.response?.data?.message || "Failed to create notice.");
    }
  };

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-white py-12 px-4">

        <div className="max-w-5xl mx-auto">

          {/* Page Header */}

          <div className="mb-10 text-center">

            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 shadow-xl mb-5">

              <FaPlusCircle className="text-white text-4xl" />

            </div>

            <h1 className="text-5xl font-extrabold text-gray-800">
              Create New Notice
            </h1>

            <p className="mt-4 text-lg text-gray-500 max-w-2xl mx-auto">
              Publish announcements, events, exams, and important updates for everyone.
            </p>

          </div>

          {/* Form */}

          <NoticeForm onSubmit={saveNotice} />

        </div>

      </div>
    </>
  );
}