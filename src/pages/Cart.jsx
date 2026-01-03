import { Container, ListGroup, Button, Row, Col } from 'react-bootstrap'

export default function Cart({ cart = [] }) {
  const total = cart.reduce((sum, item) => sum + item.price, 0)

  return (
    <Container className="mt-4 text-light">
      <h2 className="mb-4">Your Cart</h2>
      {cart.length === 0 ? (
        <div className="text-center py-5">
            <i className="bi bi-cart-x display-1 text-secondary mb-3 d-block"></i>
            <p className="lead">Your cart is empty.</p>
        </div>
      ) : (
        <Row>
            <Col md={8}>
                <ListGroup className="mb-4">
                    {cart.map((item, index) => (
                    <ListGroup.Item key={index} className="bg-dark text-light border-secondary d-flex justify-content-between align-items-center p-3">
                        <div className="d-flex align-items-center">
                        <img src={item.image} alt={item.name} style={{ width: '60px', height: '60px', objectFit: 'cover', marginRight: '1rem', borderRadius: '8px' }} />
                        <div>
                            <h5 className="mb-1">{item.name}</h5>
                            <small className="text-secondary">Category: Electronics</small>
                        </div>
                        </div>
                        <span className="fw-bold">₹{item.price}</span>
                    </ListGroup.Item>
                    ))}
                </ListGroup>
            </Col>
            <Col md={4}>
                <div className="p-4 bg-dark border border-secondary rounded-3">
                    <h4 className="mb-3">Order Summary</h4>
                    <div className="d-flex justify-content-between mb-2">
                        <span>Subtotal</span>
                        <span>₹{total}</span>
                    </div>
                    <div className="d-flex justify-content-between mb-2">
                        <span>Shipping</span>
                        <span className="text-success">Free</span>
                    </div>
                    <hr className="border-secondary" />
                    <div className="d-flex justify-content-between mb-4">
                        <span className="h5">Total</span>
                        <span className="h5 text-primary">₹{total}</span>
                    </div>
                    <Button variant="success" size="lg" className="w-100">Checkout</Button>
                </div>
            </Col>
        </Row>
      )}
    </Container>
  )
}
