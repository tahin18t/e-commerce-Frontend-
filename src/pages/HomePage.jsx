import React from 'react'
import Layout from '../layout/Layout'
import CategoryList from '../components/CategoryList'
import BrandList from '../components/BrandList'

const HomePage = () => {
  return (
    <>
      <Layout>
        <CategoryList />
        <hr className="h-[2px] border-0 bg-gradient-to-r from-transparent via-gray-500 to-transparent" />
        <BrandList />
      </Layout>
    </>
  )
}

export default HomePage