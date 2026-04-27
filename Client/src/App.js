import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';
import Header from './Component/Header';
import {BrowserRouter, Routes, Route} from 'react-router-dom'
import HomeRoute from './Routes/HomeRoute.jsx';
import AboutRoute from './Routes/AboutRoute.jsx';
import DesktopsRoute from './Routes/DesktopsRoute.jsx';
import LaptopsRoute from './Routes/LaptopsRoute.jsx';
import SignIn from './Routes/loginRoute.jsx';
import SignUp from './Routes/RegisterRoute.jsx';
import Details from './Pages/Details.jsx';
import productData from './Deskandmonpage/deskjson.js';
import { useState } from 'react';
import Cart from './Pages/Card.jsx';
import ContactRoute from './Routes/ContactRoute.jsx';
import Footer from './Pages/Footer.jsx';
import { AdminRoute } from './Routes/AdminRoute.jsx';
import AdminEditpage from './Pages/AdminEditpage.jsx';


function App() {
 const [productdetails, setProductdetails] = useState([]);
 const [cart, setCart] = useState([]);
 const [auth, setAuth] = useState(false);
 const [sid, setID] = useState("");
 const [admin, setAdmin] = useState(false);



 const card = (id) => {
  const temp = productData.filter((c) => c.id === id);
  setCart((s) => [...cart, ...temp])
 }
  const data = (id) => {
    //const temp = productData.filter((i)=> i.id === id);
    setProductdetails(id);
  }
  return (
      <>
          <BrowserRouter>                          
            <Routes>
              <Route path='/' element={<><Header setAuth={setAuth} setAdmin={setAdmin} auth={auth} admin={admin} id={sid}/><HomeRoute auth={auth}/><Footer /></>} />
              <Route path='/About' element={<><Header/><AboutRoute/><Footer /></>}/>
              <Route path='/Desktops' element={<><Header/><DesktopsRoute admin={admin} detail={data} id={sid} setID={setID}/><Footer /></>} />
              <Route path='/Laptops' element={<><Header/><LaptopsRoute admin={admin} detail={data}/><Footer /></>}/>
              <Route path='/SignIn' element={<><Header/><SignIn auth={auth} setAdmin={setAdmin} setAuth={setAuth} setID={setID} /><Footer /></>}/>
              <Route path='/SignUp' element={<><Header/><SignUp/><Footer /></>}/>
              <Route path='/Details/:id' element={<><Header/><Details Data={productdetails} auth={auth} uId={sid} card={card} id={sid}/><Footer /></>}/>
              <Route path='/Cart' element={<><Header/><Cart data={cart} auth={auth} id={sid} /></>}/>
              <Route path='/ContactRoute' element={<><Header/><ContactRoute /><Footer /></>}/>
              <Route path='/Footer' element={<><Header/><Footer /></>}/>
              <Route path='/AdminRoute' element={<> <Header/> <AdminRoute/> <Footer/> </>}/>
              <Route path='/edit' element={<> <Header/> <AdminEditpage Data={productdetails}/> <Footer/> </>}/>

            </Routes>
          
          </BrowserRouter>
      </>
  );
}

export default App;
