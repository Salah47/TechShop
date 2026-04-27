import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import { Link } from 'react-router-dom';
const Header = ({admin,auth,setAuth,setAdmin}) => {

  const handlelogout =() => {
    setAuth(false)
    setAdmin(false)
  }


  return (
    <>
    <Navbar expand="lg" bg="dark" data-bs-theme="dark" className='  mb-3 'sticky="top" style={{height: "70px"}}>
    <Container>
      <Navbar.Brand href="/">Tech-Shop</Navbar.Brand>
      <Navbar.Toggle aria-controls="basic-navbar-nav" />
      <Navbar.Collapse id="basic-navbar-nav">
        <Nav className="me-auto">
          <Nav.Link>
            <Link style={{textDecoration: 'none'}} to="/">Home</Link>
          </Nav.Link>
          <Nav.Link>
            <Link  style={{textDecoration: 'none'}} to="/About">About</Link>
          </Nav.Link>
          <Nav.Link>
            <Link  style={{textDecoration: 'none'}} to="/Laptops">Laptops</Link>
          </Nav.Link>
          <Nav.Link>
            <Link  style={{textDecoration: 'none'}} to='/Desktops'>Desktops</Link>
          </Nav.Link>
          
          <Nav.Link>
                 <Link  style={{textDecoration: 'none'}} to="/Cart">Cart items</Link>
          </Nav.Link>
          <Nav.Link>
            <Link  style={{textDecoration: 'none'}} to="/ContactRoute ">Contact US</Link>
          </Nav.Link>
          
          {admin ? <Nav.Link>
            <Link  style={{textDecoration: 'none'}} to="/AdminRoute">create</Link>
          </Nav.Link>: <></>}
        </Nav>
        <Nav.Link style={{marginLeft:"auto"}}>
            {auth ? <Link  style={{textDecoration: 'none'}} onClick={() => handlelogout()}>Logut</Link>:<Link  style={{textDecoration: 'none'}} to="/SignIn">Login/Register</Link>}
            
          </Nav.Link>
      </Navbar.Collapse>
    </Container>
  </Navbar>
  
  </>
  )
}

export default Header
