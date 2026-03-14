import React from "react";
import AdminMenu from "../../components/Layout/AdminMenu";
import Layout from "./../../components/Layout/Layout";
import { useSelector } from "react-redux";

const AdminDashboard = () => {
  const { user } = useSelector((state) => state.auth);

  return (
    <Layout>
      <div className="min-h-screen bg-gradient-to-b from-[#fffaf6] to-white p-8">

        <div className="max-w-6xl mx-auto flex gap-8">

       
          <div className="w-1/4">
            <AdminMenu />
          </div>

          <div className="w-3/4">

            <div className="bg-white rounded-2xl shadow-md border border-rose-100 p-8 transition hover:shadow-lg">

              <h2 className="text-2xl font-semibold text-gray-800 mb-6">
                Admin Profile
              </h2>

              <div className="space-y-4">

                <div className="flex justify-between border-b pb-2">
                  <span className="text-gray-500">Name</span>
                  <span className="font-medium text-gray-800">{user?.name}</span>
                </div>

                <div className="flex justify-between border-b pb-2">
                  <span className="text-gray-500">Email</span>
                  <span className="font-medium text-gray-800">{user?.email}</span>
                </div>

                <div className="flex justify-between">
                  <span className="text-gray-500">Contact</span>
                  <span className="font-medium text-gray-800">{user?.phone}</span>
                </div>

              </div>

            </div>

          </div>

        </div>

      </div>
    </Layout>
  );
};

export default AdminDashboard;