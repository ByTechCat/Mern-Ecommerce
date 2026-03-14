import React from 'react'
import Footer from './Footer'
import Navbar from './Navbar'
// import { ToastContainer} from 'react-toastify';
import  { Toaster } from 'react-hot-toast';

const Layout = ({children}) => {
  return (
    <>

<div className='bg-[#fffef4]'>
  <Navbar />

<main >
  {/* <ToastContainer /> */}
  <Toaster />
    {children}
</main>
 <Footer />
</div>
    </>
  )
}

export default Layout