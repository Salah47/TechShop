import React from 'react'
import 'bootstrap/dist/css/bootstrap.min.css';
import '../Laptoppage/laptop.css'
import Heroside from '../Component/Heroside'
import ButtonBaseDemo from '../Component/allproduct';
import Apprender from '../Component/testingcard/Apprend';
import '../Stylespage/homepage.css'

const HomeRoute = () => {
  return (
    <div fixed="top" className='HRP' >
      <Heroside/>
      <ButtonBaseDemo/>
      <Apprender/>
      
    </div>
  )
}

export default HomeRoute