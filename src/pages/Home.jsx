import React from 'react'
import Hero from '../components/Hero'
import FeaturedDestination from '../components/FeaturedDestination'
import ExclusiveOffers from '../components/ExclusiveOffers'
import Testimonial from '../components/Testimonial'
import Newslater from '../components/Newslater'

const Home = () => {
  return (
    <>
      <Hero></Hero>
      <FeaturedDestination />
      <ExclusiveOffers />
      <Testimonial />
      <Newslater />
    </>
  )
}

export default Home
