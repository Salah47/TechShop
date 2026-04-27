import React from 'react'
import { Link } from 'react-router-dom'
const Footer = () => {
  return (
    <>
     
 
  <footer className="text-center text-white " style={{backgroundColor:"grey" }}>
   
    <div className="container">
   
      <section className="mt-5">
    
        <div className="row text-center d-flex justify-content-center pt-5">
        
          <div className="col-md-2">
            <h6 className="text-uppercase font-weight-bold">
              <Link to="/About" className="text-white">About us</Link>
            </h6>
          </div>
        
          <div className="col-md-2">
            <h6 className="text-uppercase font-weight-bold">
              <Link to="/" className="text-white">Products</Link>
            </h6>
          </div>
       
          <div className="col-md-2">
            <h6 className="text-uppercase font-weight-bold">
              <Link to="/SignIn" className="text-white">login/Register</Link>
            </h6>
          </div>
          
         
          <div className="col-md-2">
            <h6 className="text-uppercase font-weight-bold">
              <Link to="/ContactRoute" className="text-white">Contact</Link>
            </h6>
          </div>
         
        </div>
   
      </section>
    

      <hr className="my-5" />

      
      <section className="mb-5">
        <div className="row d-flex justify-content-center">
          <div className="col-lg-8">
            <h2 style={{textAlign:"center"}}>Level Up Your Gaming Experience!</h2>
            <p>
            Explore our collection of high-performance gaming laptops and powerful PCs. From lightning-fast processors to immersive graphics, we’ve got the gear to take your gameplay to the next level. Whether you’re a casual gamer or a competitive pro, our cutting-edge machines are designed for victory. Get ready to dominate the virtual battlefield
            </p>
          </div>
        </div>
      </section>
    
      <section className="text-center mb-5">
        <Link to="g" className="text-white me-4">
          <i className="fab fa-facebook-f"></i>
        </Link>
        <Link to="h" className="text-white me-4">
          <i className="fab fa-twitter"></i>
        </Link>
        <Link to="h" className="text-white me-4">
          <i className="fab fa-google"></i>
        </Link>
        <Link to="h" className="text-white me-4">
          <i className="fab fa-instagram"></i>
        </Link>
        <Link to="h" className="text-white me-4">
          <i className="fab fa-linkedin"></i>
        </Link>
        <Link to="h" className="text-white me-4">
          <i className="fab fa-github"></i>
        </Link>
      </section>
    
    </div>
   
    <div
         className="text-center p-3"
         style={{backgroundcolor: "rgba(0, 0, 0, 0.2)"}}
         >
      © 2020 Copyright:
      <Link className="text-white" to="https://TechShop.com/"
         >TechShop.com<
       /Link>
    </div>
  
  </footer>
 
   
   </>
  )
}

export default Footer
