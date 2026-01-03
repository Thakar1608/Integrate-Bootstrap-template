import { Navbar, Nav, Container, Badge } from 'react-bootstrap'
import { Link } from 'react-router-dom'

export default function MyNavbar({ cartCount = 0 }) {
  return (
    <Navbar bg="dark" variant="dark" expand="lg" className="navbar sticky-top">
      <Container>
        <Navbar.Brand as={Link} to="/" className="navbar-brand">ShopX</Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link as={Link} to="/" className="nav-link">Home</Nav.Link>
            <Nav.Link as={Link} to="/products" className="nav-link">Products</Nav.Link>
          </Nav>
          <Nav>
            <Nav.Link as={Link} to="/cart" className="nav-link position-relative">
              <i className="bi bi-cart-fill fs-5"></i>
              {cartCount > 0 && (
                <Badge bg="danger" pill className="position-absolute top-0 start-100 translate-middle">
                  {cartCount}
                </Badge>
              )}
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  )
}
