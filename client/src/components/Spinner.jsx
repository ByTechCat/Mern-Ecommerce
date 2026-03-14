import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";

const Spinner = ({path ="login"}) => {
  const [count, setCount] = useState(3);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const interval = setInterval(() => {
      setCount((prev) => prev - 1);
    }, 1000);
    if (count === 1) {
      navigate(`/${path}`, 
        { state: location.pathname });
    }
    return () => clearInterval(interval);
  }, [count, navigate, location,path]);

  return (
    <div className="flex flex-col items-center justify-center h-screen gap-4">
      <h1 className="text-xl font-semibold text-gray-600">
        Redirecting in {count} second{count !== 1 ? "s" : ""}...
      </h1>
      <div className="w-10 h-10 border-4 border-pink-300 border-t-pink-500 rounded-full animate-spin" />
    </div>
  );
};

export default Spinner;