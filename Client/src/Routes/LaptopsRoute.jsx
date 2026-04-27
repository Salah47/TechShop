import React from 'react'
import Laprender from '../Laptoppage/Laptoprendar'
const LaptopsRoute = (props) => {
  return (
    <>
      <Laprender detail={props.detail} admin={props.admin}/>
    </>
  )
}

export default LaptopsRoute