import React from 'react'
import Layout from '../components/Layout/Layout'
import Hero from '../components/Layout/Hero'
import Categories from '../components/Layout/Categories'
import FeaturedProducts from '../components/Layout/FeaturedProducts'


const HomePage = () => {
  return (
    <Layout >
      <Hero />
      <Categories />
<FeaturedProducts />
    </Layout>
  )
}

export default HomePage