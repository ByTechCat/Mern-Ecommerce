
import { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import { Outlet } from "react-router-dom";
import axios from "axios";
import Spinner from "../Spinner";

export default function AdminRoute () {
 const [ok, setOk] = useState(false);
   const { token } = useSelector((state) => state.auth);
 
   useEffect(() => {
     const authCheck = async () => {
       const res = await axios.get(`${import.meta.env.VITE_API}/api/v1/auth/admin-auth`, {
         headers: {
           Authorization: token,
         },
       });
       if (res.data) {
         setOk(true);
       } else {
         setOk(false);
       }
     };
     if (token) authCheck();
   }, [token]);
 
   return ok ? <Outlet /> : <Spinner path="/"/>;
}

