import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Table, Button } from 'react-bootstrap';

// Example product data (replace with your actual data)
const products = [
  { id: 1, name: 'Powerful Gaming Laptop', price: 1299.99, quantity: 1 },
  { id: 2, name: 'Sleek Ultrabook', price: 999.99, quantity: 2 },
];

const Cart = ({id}) => {
  const [cartItems, setCartItems] = useState([]); // Initial cart items
  const [data, setData] = useState([]);


  useEffect(() => {
    // Fetch cart items from persistent storage (e.g., localStorage)
    async function card(){
      const response = await fetch(`http://localhost:4000/api/iterms/cart/${id}`);
      const responseData = await response.json();

      console.log(responseData)
      setData(responseData);
    }
    card()
  }, [data]);

  const handleUpdateQuantity = async(productId, newQuantity) => {
    console.log(productId)
    const response = await fetch(`http://localhost:4000/api/iterms/cart/${productId}`,{
      method: "PATCH",
      headers:{
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        
        quantity: newQuantity,
      })
     })
     const responseData = await response.json()
  };

  const handleRemoveItem = async(productId) => {
    const response = await fetch(`http://localhost:4000/api/iterms/cart/${productId}`,{
      method: "DELETE",
      headers:{
        "Content-Type": "application/json"
      }
     })
     const responseData = await response.json()
     console.log(responseData)
  };

  const calculateTotalPrice = () => {
    return data.reduce((total, item) => total + item.Iid.price * item.quantity, 0);
  };

  const checkout =async () => {
    // Implement your checkout logic here
    const response = await fetch(`http://localhost:4000/api/iterms/all/${id}`,{
      method: "DELETE",
      headers:{
        "Content-Type": "application/json"
      }
     })
     const responseData = await response.json()
     console.log(responseData)
  };

  return (
    <Container className='py-4'>
      <Row>
        <Col md={8}>
          <h2>Your Shopping Cart</h2>
          <Table striped bordered hover responsive>
            <thead>
              <tr>
                <th>Product</th>
                <th>Quantity</th>
                <th>Price</th>
                <th>Remove</th>
              </tr>
            </thead>
            <tbody>
              {data.map((item) => (
                
                <tr key={item._id}>
                  <td>
                   {item.Iid.name}
                  </td>
                  <td>
                    <input
                      type="number"
                      min="1"
                      value={item.quantity}
                      onChange={(e) => handleUpdateQuantity(item._id, e.target.value)}
                    />
                  </td>
                  <td>${item.Iid.price * item.quantity}</td>
                  <td>
                    <Button variant="secondary" size="sm" onClick={() => handleRemoveItem(item._id)}>
                      Remove
                    </Button>
                  </td>
                </tr>
                
              ))}
            </tbody>
          </Table>
        </Col>
        <Col md={4}>
          <h2>Cart Summary</h2>
          <p>
            <strong>Total Items:</strong> {data.length}
          </p>
          <p>
            <strong>Total Price:</strong> ${calculateTotalPrice()}
          </p>
          <Button variant="primary" size="lg" onClick={checkout}>
            Checkout
          </Button>
        </Col>
      </Row>
    </Container>
  );
};

export default Cart;