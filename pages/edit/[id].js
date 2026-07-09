import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import axios from "axios";

import Navbar from "../../components/Navbar";
import NoticeForm from "../../components/NoticeForm";

export default function EditNotice() {
  const router = useRouter();
  const { id } = router.query;

  const [notice, setNotice] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (id) {
      fetchNotice();
    }
  }, [id]);

  const fetchNotice = async () => {
    try {
      const res = await axios.get(`/api/notices/${id}`);
      setNotice(res.data);
    } catch (error) {
      alert("Notice not found");
      router.push("/");
    } finally {
      setLoading(false);
    }
  };

  const updateNotice = async (data) => {
    try {
      await axios.put(`/api/notices/${id}`, data);
      alert("Notice Updated Successfully");
      router.push("/");
    } catch (error) {
      alert(error.response?.data?.message || "Update Failed");
    }
  };

  if (loading) {
    return (
      <>
        <Navbar />

        <div className="min-h-screen bg-white flex items-center justify-center">
          <div className="text-center">
            <div className="w-14 h-14 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto"></div>
            <p className="mt-5 text-xl font-medium text-gray-600">
              Loading Notice...
            </p>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-white py-10 px-4">

        <div className="max-w-4xl mx-auto">

          <div className="mb-8 text-center">

            <h1 className="text-4xl font-bold text-gray-800">
              Edit Notice
            </h1>

            <p className="mt-2 text-gray-500">
              Update the notice information and save your changes.
            </p>

          </div>

          <NoticeForm
            initialData={notice}
            onSubmit={updateNotice}
          />

        </div>

      </div>
    </>
  );
}