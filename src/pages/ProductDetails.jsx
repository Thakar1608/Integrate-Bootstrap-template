import React, { useContext, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { Container, Row, Col, Button, Form } from 'react-bootstrap'
import products from '../data/products'
import { CartContext } from '../App.jsx'

export default function ProductDetails(){
  const { id } = useParams()
  const product = products.find(p=> String(p.id) === id)
  const { addToCart } = useContext(CartContext)
  const [qty, setQty] = useState(1)
  const navigate = useNavigate()

  if(!product) return <Container><p>Product not found.</p></Container>

  const handleAdd = () =>{
    addToCart(product, qty)
    navigate('/cart')
  }

  return (
    <Container>
      <Row className="g-4">
        <Col md={6}>
          <img src={product.image} alt={product.name} className="img-fluid rounded" />
        </Col>
        <Col md={6}>
          <h3>{product.name}</h3>
          <p className="text-muted">⭐ {product.rating}</p>
          <h4 className="text-primary">${product.price.toFixed(2)}</h4>
          <p className="mt-3 text-muted">{product.description}</p>

          <Form.Group className="d-flex align-items-center mt-3" style={{maxWidth:180}}>
            <Form.Label className="me-3 mb-0">Quantity</Form.Label>
            <Form.Control type="number" min={1} value={qty} onChange={(e)=>setQty(Math.max(1, Number(e.target.value)))} />
          </Form.Group>

          <div className="mt-4">
            <Button variant="primary" className="me-2" onClick={handleAdd}><i className="bi bi-cart-plus me-2"></i>Add to Cart</Button>
            <Button variant="outline-light" onClick={()=>navigate('/products')}>Continue Shopping</Button>
          </div>
        </Col>
      </Row>
    </Container>
  )
}
