import React from "react";
import UserMenu from "../../components/Layout/UserMenu";
import Layout from "./../../components/Layout/Layout";

const Orders = () => {
  return (
    <Layout title={"Your Orders"}>
      <div className="max-w-6xl mx-auto p-4">

        <div className="flex flex-col md:flex-row gap-8">

         
          <div className="w-fit">
            <UserMenu />
          </div>

        
          <div className="flex-1 bg-rose-50 border border-rose-100 rounded-2xl p-6 shadow-sm">

            <h1 className="text-2xl font-semibold text-rose-500 mb-4">
              All Orders
            </h1>

            <p className="text-gray-600 text-sm">
              Your order history will appear here.
            </p>

          </div>

        </div>

      </div>
    </Layout>
  );
};

export default Orders;