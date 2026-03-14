import React from "react";
import { NavLink } from "react-router-dom";
import { FiFolder, FiPackage, FiUsers } from "react-icons/fi";

const AdminMenu = () => {
  const base =
    "flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200";

  const inactive =
    "text-gray-700 hover:bg-rose-50 hover:text-rose-500 hover:translate-x-1";

  const active =
    "bg-rose-400 text-white shadow-md";

  return (
    <div className="bg-white  flex flex-col w-fit rounded-2xl shadow-md border border-rose-100 p-6">

      <h4 className="text-lg font-semibold text-gray-800 mb-5 text-center">
        Admin Panel
      </h4>

      <div className="flex flex-col gap-2">

        <NavLink
          to="/dashboard/admin/create-category"
          className={({ isActive }) =>
            `${base} ${isActive ? active : inactive}`
          }
        >
          <FiFolder className="text-lg" />
          Create Category
        </NavLink>

        <NavLink
          to="/dashboard/admin/create-product"
          className={({ isActive }) =>
            `${base} ${isActive ? active : inactive}`
          }
        >
          <FiPackage className="text-lg" />
          Create Product
        </NavLink>

        <NavLink
          to="/dashboard/admin/users"
          className={({ isActive }) =>
            `${base} ${isActive ? active : inactive}`
          }
        >
          <FiUsers className="text-lg" />
          Users
        </NavLink>

      </div>
    </div>
  );
};

export default AdminMenu;