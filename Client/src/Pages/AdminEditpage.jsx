import { useEffect, useState } from 'react';
import Form from 'react-bootstrap/Form';
import {useNavigate} from'react-router-dom'
import Button from 'react-bootstrap/Button'

function AdminEditpage({Data}) {

  const [name, setName] = useState('')
  const [photo, setPhoto] = useState('')
  const [productType, setProductType] = useState('')
  const [price, setPrice] = useState()
  const [rating, setRating] = useState()
  const [timeleft, setTimeLeft] = useState()
  const [category, setCategory] = useState('')
  const [description, setDescription] = useState('')
  const [totalsales, setTotalSales] = useState()
  const navigate = useNavigate()
    useEffect(() =>{
      async function card(){
        const response = await fetch(`http://localhost:4000/api/iterms/detail/${Data}`);
        const responseData = await response.json();
  
  
        setName(responseData.data.name)
        setPhoto(responseData.data.image)
        setProductType(responseData.data.productType)
        setPrice(responseData.data.price)
        setRating(responseData.data.rating)
        setTimeLeft(responseData.data.timeLeft)
        setCategory(responseData.data.category)
        setDescription(responseData.data.description)
        setTotalSales(responseData.data.totalSales)


      }
      card()
    },[Data])
    const handleSubmit = async (event) => {
      console.log("sss")
     const res = await fetch(`http://localhost:4000/api/iterms/edit/${Data}`,{
        method:"PATCH",
        headers: {
          'Content-Type':'application/json'
        },
        body: JSON.stringify({
          name,photo,productType,price,rating,timeleft,category,description,totalsales
  
        })
      })
      const resData =await res.json();
  
     
     if(resData.msg === "check"){
     }else{
      console.log(resData)
      
     navigate("/")
     }
    };
  return (
    <>
        <h2 className='d-flex justify-content-center'>ADMIN DASHBOARD</h2>
        <h2>Edit Product</h2>
      <Form.Floating className="mb-3">
        <Form.Control
          id="floatingInputCustom"
          type="name"
          placeholder="Name"
          value={name}
          onChange={(e) =>  setName(e.target.value)}
        />
        <label htmlFor="floatingInputCustom">Name</label>
      </Form.Floating>

      <Form.Floating className="mb-3">
        <Form.Control
          id="floatingInputCustom"
          type="photo"
          placeholder="image path"
          value={photo}
          onChange={(e) => setPhoto(e.target.value)}
        />
        <label htmlFor="floatingInputCustom">Image</label>
      </Form.Floating>

      <Form.Floating className="mb-3">
        <Form.Control
          id="floatingInputCustom"
          type="productType"
          placeholder="product type"
          value={productType}
          onChange={(e) => setProductType(e.target.value)}
        />
        <label htmlFor="floatingInputCustom">Product Type</label>
      </Form.Floating>

      <Form.Floating className="mb-3">
        <Form.Control
          id="floatingInputCustom"
          type="price"
          placeholder="Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />
        <label htmlFor="floatingInputCustom">Price</label>
      </Form.Floating>

      <Form.Floating className="mb-3">
        <Form.Control
          id="floatingInputCustom"
          type="rating"
          placeholder="Rating"
          value={rating}
          onChange={(e) => setRating(e.target.value)}
        />
        <label htmlFor="floatingInputCustom">Rating</label>
      </Form.Floating>

      <Form.Floating className="mb-3">
        <Form.Control
          id="floatingInputCustom"
          type="timeleft"
          placeholder="Time Left"
          value={timeleft}
          onChange={(e) => setTimeLeft(e.target.value)}
        />
        <label htmlFor="floatingInputCustom">Time Left</label>
      </Form.Floating>

      <Form.Floating className="mb-3">
        <Form.Control
          id="floatingInputCustom"
          type="category"
          placeholder="Category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        />
        <label htmlFor="floatingInputCustom">Category</label>
      </Form.Floating>

      <Form.Floating className="mb-3">
        <Form.Control
          id="floatingInputCustom"
          type="description"
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <label htmlFor="floatingInputCustom">Description</label>
      </Form.Floating>

      <Form.Floating className="mb-3">
        <Form.Control
          id="floatingInputCustom"
          type="totalsales"
          placeholder="Total Sales"
          value={totalsales}
          onChange={(e) => setTotalSales(e.target.value)}
        />
        <label htmlFor="floatingInputCustom">Total Sales</label>
        <br />
        <Button variant="success" onClick={()=> handleSubmit()} type="submit">
       Update
      </Button>
      </Form.Floating>
    </>
  );
}

export default AdminEditpage;