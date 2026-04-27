import React from 'react'
import { useEffect } from 'react';
import { useState } from 'react';
import { Image, Container, Row, Col, Card, Button } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';

const Details = ({Data, auth,uId}) => {
  const navigate = useNavigate();

  const [data, setData] = useState({});

  useEffect(() =>{
    async function card(){
      const response = await fetch(`http://localhost:4000/api/iterms/detail/${Data}`);
      const responseData = await response.json();


      setData(responseData.data);
    }
    card()
  },[Data])

  const addcard = async (e,id) =>{
    e.preventDefault();
    console.log( uId +"hgffhgfhg",+ id)
    
     const response = await fetch('http://localhost:4000/api/iterms/cart',{
      method: "post",
      headers:{
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        productId: Data,
        uId: uId,
        quantity: 1,
      })
     })

     const  responseData = await response.json();
     console.log(responseData)
     navigate("/cart")

  }
return (
  <div>
    
   <Container>
   <Row>
     <Col md={6}>
       <Image src={data.image} alt={data.name} fluid />
     </Col>
     <Col md={6}>
       <Card>
         <Card.Body>
           <Card.Title>{data.name}</Card.Title>
           <Card.Text>
             ${data.price}
           </Card.Text>
           <Card.Text>{data.description}</Card.Text>
            {auth ?  <Button variant="primary" onClick={(e) => addcard(e,data._id)}>Add to Cart</Button>: <Button variant="primary" onClick={(e) => navigate("/SignIn")}>Loin First to add to cart</Button>}
          
           <Button variant="secondary">Wish list</Button>
         </Card.Body>
       </Card>
     </Col>
   </Row>
 </Container>
  
  </div>
)
}

export default Details
