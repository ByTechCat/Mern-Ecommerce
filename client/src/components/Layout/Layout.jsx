import React from 'react'
import Footer from './Footer'
import Navbar from './Navbar'
import { ToastContainer} from 'react-toastify';

const Layout = ({children}) => {
  return (
    <>

<div className='bg-[#fffef4]'>
  <Navbar />

<main >
  <ToastContainer />
    {children}
</main>
 <Footer />
</div>
    </>
  )
}

export default Layout