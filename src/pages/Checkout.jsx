import React, { useContext, useState } from 'react'
import { Container, Row, Col, Form, Button, Card } from 'react-bootstrap'
import { CartContext } from '../App.jsx'

export default function Checkout(){
  const { cart, clearCart } = useContext(CartContext)
  const [shipping, setShipping] = useState({name:'',address:'',city:'',zip:'',country:''})
  const subtotal = cart.reduce((s,i)=> s + i.price*i.qty, 0)
  const shippingCost = subtotal>50 || subtotal===0 ? 0 : 5.99
  const total = subtotal + shippingCost

  const placeOrder = () =>{
    // Pure frontend demo: show alert and clear cart
    alert('Order placed! Thank you for your purchase.')
    clearCart()
  }

  return (
    <Container>
      <h3 className="mb-3">Checkout</h3>
      <Row>
        <Col md={7}>
          <Card className="card-custom p-3">
            <h5 className="mb-3">Shipping Information</h5>
            <Form>
              <Row className="g-2">
                <Col sm={6}><Form.Control placeholder="Full name" value={shipping.name} onChange={(e)=> setShipping({...shipping,name:e.target.value})} /></Col>
                <Col sm={6}><Form.Control placeholder="Address" value={shipping.address} onChange={(e)=> setShipping({...shipping,address:e.target.value})} /></Col>
                <Col sm={4}><Form.Control placeholder="City" value={shipping.city} onChange={(e)=> setShipping({...shipping,city:e.target.value})} /></Col>
                <Col sm={4}><Form.Control placeholder="ZIP" value={shipping.zip} onChange={(e)=> setShipping({...shipping,zip:e.target.value})} /></Col>
                <Col sm={4}><Form.Control placeholder="Country" value={shipping.country} onChange={(e)=> setShipping({...shipping,country:e.target.value})} /></Col>
              </Row>
            </Form>
          </Card>
        </Col>
        <Col md={5}>
          <Card className="card-custom p-3">
            <h5>Order Summary</h5>
            <div className="mt-3">
              <div className="d-flex justify-content-between"><div>Subtotal</div><div>${subtotal.toFixed(2)}</div></div>
              <div className="d-flex justify-content-between text-muted"><div>Shipping</div><div>${shippingCost.toFixed(2)}</div></div>
              <hr />
              <div className="d-flex justify-content-between fw-bold"><div>Total</div><div>${total.toFixed(2)}</div></div>
            </div>
            <Button className="w-100 mt-4" variant="primary" onClick={placeOrder} disabled={cart.length===0}>Place Order</Button>
          </Card>
        </Col>
      </Row>
    </Container>
  )
}
