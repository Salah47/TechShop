import  Products  from './laptoppage';
//import contents from '../Deskandmonpage/deskjson';
import Button from 'react-bootstrap/Button';
import './laptop.css';
import '../App.css'
import { useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
 function Laprender(props) {
    const navigate = useNavigate();

    const clickListener = (id) =>{
        props.detail(id);
        navigate(`/details/${id}`)

    }
    const editListe = (id) =>{
        props.detail(id);
        navigate(`/edit/`)

    }
    const [datas, setDatas] = useState([]);
    useEffect(()=>{
        async function res(){

            const response = await fetch('http://localhost:4000/api/iterms/category/Laptop');
            const responseData = await response.json();
            setDatas(responseData)
        }
        res()
    },[datas])

    const deleteClickHandle = async(id)=>{
        const response = await fetch(`http://localhost:4000/api/iterms/item/${id}`,{
      method: "DELETE",
      headers:{
        "Content-Type": "application/json"
      }
     })
     const responseData = await response.json()
    }
    return(
           <div className='App'>
               {datas.map(contents => (
                contents.category === "Laptop"?
                    <div >
                        <div onClick={() => clickListener(contents._id)}>
                   <Products 
                       key={contents._id}
                       image={contents.image}
                       name={contents.name}
                       price={contents.price}
                       totalSales={contents.totalSales}
                       timeLeft={contents.timeLeft}
                       rating={contents.rating}
                       

                   />
                   </div>
                   {props.admin ?<><Button variant="success" onClick={() => editListe(contents._id)}>edit</Button>
                   <Button variant="danger" onClick={() => deleteClickHandle(contents._id)}>Delete</Button></> : <></>}
                   

                   </div>
                   : ''
               ))}
           </div>
    )
}export default Laprender