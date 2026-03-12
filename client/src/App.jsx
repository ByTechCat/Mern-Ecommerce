
import {Route,Routes} from "react-router-dom"
import HomePage from "./pages/HomePage"
import About from "./pages/About"
import Contact from "./pages/Contact"
import PageNotFound from "./pages/PageNotFound"
import Policy from "./pages/Policy"
import  Shop  from "./pages/Shop"
import Register from "./pages/auth/Register"
import { ToastContainer} from 'react-toastify';

function App() {
 
  return (
   <>
 <Routes >
  <Route path="/" element={<HomePage />} />
   <Route path="/about" element={<About />} />
    <Route path="/contact" element={<Contact/>} />
     <Route path="/policy" element={<Policy />} />
     <Route path="/shop" element={<Shop/>} />
       <Route path="/register" element={<Register/>} />
      <Route path="*" element={<PageNotFound />} />
 </Routes>
   
   </>
  )
}

export default App
