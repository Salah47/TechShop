import Carousel from 'react-bootstrap/Carousel';
import React from 'react'

import img1 from "../imagesFolder/slideer/img-hero2.jpg"
import img2 from '../imagesFolder/slideer/maxim-hopman-Hin-rzhOdWs-unsplash (1).jpg'
import alienware from '../imagesFolder/slideer/Alienware x15 R2 RGB Lighting.jpg'
import Nvidia from '../imagesFolder/slideer/Nvidia is planning on improving your gaming laptop experience with Super RTX graphics.jpg'
import bestgrapic from '../imagesFolder/slideer/How to Add Innovation to UI Design Patterns.jpg'
 const sliderData = [
    {
        id:1,
        imgs:img1,
        title:"MacBook Official",
        description:"Get the best from MacBook offic",
        Link:""
    },
    {
        id:1,
        imgs:img2,
        title:"MacBook Pro 16",
        description:"the latest MacBook in the market",
        Link:""
    },
    {
      id:1,
      imgs:alienware,
      title:"Alienware M18",
      description:"Get the latest Alienware of the year 2024",
      Link:""
  },
   {
    id:1,
    imgs:Nvidia,
    title:"HP Vitus Pro 15",
    description:"Another motivation from HP vitus ",
    Link:""
},
{
  id:1,
  imgs:bestgrapic,
  title:"Lenovo Ideapad slime",
  description:"Best Student Laptop from Lenovo",
  Link:""
}
]
const Heroside = () => {
  return (
    <section id='carousels' className='carousel-block mb-3 '>
         <Carousel>
    {
        sliderData.map(slide => {
            return(

      <Carousel.Item key={slide.id}>
       <img className='d-block w-100' src={slide.imgs} alt="" />
        <Carousel.Caption>
          <h3>{slide.title}</h3>
          <p>{slide.description}</p>
          <a  className='btn btn-primary' href={slide.Link}>click for more </a>
        </Carousel.Caption>
      </Carousel.Item>
            )
        })
    }
    </Carousel>
    </section>
  )
}

export default Heroside
