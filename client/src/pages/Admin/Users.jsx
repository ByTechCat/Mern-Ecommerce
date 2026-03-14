import React from "react";
import AdminMenu from "../../components/Layout/AdminMenu";
import Layout from "./../../components/Layout/Layout";

const Users = () => {
  return (
    <Layout>
      <div className="max-w-6xl mx-auto p-4">

        <div className="flex flex-col md:flex-row gap-8">

         
          <div className="w-fit">
            <AdminMenu />
          </div>

         
          <div className="flex-1">
            <h1 className="text-2xl font-semibold text-gray-800">
              All Users
            </h1>
          </div>

        </div>

      </div>
    </Layout>
  );
};

export default Users;