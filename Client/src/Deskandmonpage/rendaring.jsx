import  Products  from './deskpages';
import Button from 'react-bootstrap/Button';
import './desktandmon.css';
import { useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';

 function Monpc(props) {
    const navigate = useNavigate();

    const clickListener = (id) =>{
        props.detail(id);
        navigate(`/details/${id}`)

    }
    const [datas, setDatas] = useState([]);
    useEffect(()=>{
        async function res(){

            const response = await fetch('http://localhost:4000/api/iterms/category/Desk');
            const responseData = await response.json();
            setDatas(responseData)
        }
        res()
    },[])
    const deleteClickHandle = async(id)=>{
        const response = await fetch(`http://localhost:4000/api/iterms/item/${id}`,{
      method: "DELETE",
      headers:{
        "Content-Type": "application/json"
      }
     })
     const responseData = await response.json()
     console.log(responseData)
    }
    return(
           <div className='App' >
               {datas.map(contents => (
                
                contents.category === "Desk"?
                <div >
                    <div onClick={() => clickListener(contents._id)}>
                   <Products 
                       key={contents.id}
                       image={contents.image}
                       name={contents.name}
                       price={contents.price}
                       totalSales={contents.totalSales}
                       timeLeft={contents.timeLeft}
                       rating={contents.rating}
                       description={contents.description}
                   />
                   </div>
                   <Button variant="success">Add</Button>
                   <Button variant="danger" onClick={() => deleteClickHandle(contents._id)}>Delete</Button>

                   </div>
                   : ''
               ))}
           </div>
    )
}export default Monpc