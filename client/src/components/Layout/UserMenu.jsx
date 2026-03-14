import React from 'react'
import { NavLink } from "react-router-dom";
import { FiFolder, FiPackage, FiUsers } from "react-icons/fi";

const UserMenu = () => {
    const base =
    "flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200";

  const inactive =
    "text-gray-700 hover:bg-rose-50 hover:text-rose-500 hover:translate-x-1";

  const active =
    "bg-rose-400 text-white shadow-md";
  return (
    <>
    <div className="bg-white  flex flex-col w-fit rounded-2xl shadow-md border border-rose-100 p-6">

      <h4 className="text-lg font-semibold text-gray-800 mb-5 text-center">
       DASHBOARD
      </h4>

      <div className="flex flex-col gap-2">

        <NavLink
          to="/dashboard/user/profile"
          className={({ isActive }) =>
            `${base} ${isActive ? active : inactive}`
          }
        >
          <FiFolder className="text-lg" />
         Profile
        </NavLink>

        <NavLink
          to="/dashboard/user/orders"
          className={({ isActive }) =>
            `${base} ${isActive ? active : inactive}`
          }  >
          <FiPackage className="text-lg" />
          Orders
        </NavLink>
      </div>
    </div>
    </>
  )
}

export default UserMenu