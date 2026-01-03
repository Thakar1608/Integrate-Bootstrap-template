import { Container, Row, Col } from 'react-bootstrap'
import ProductCard from '../components/ProductCard'

export default function Home({ addToCart, products }) {
  return (
    <>
      <Container className="mt-4 text-light">
        <div className="text-center mb-5">
            <h1 className="display-4 fw-bold">Welcome to ShopX</h1>
            <p className="lead text-secondary">Discover the best tech gadgets at unbeatable prices.</p>
        </div>
        
        <Row>
          {products.length > 0 ? (
            products.map(p => (
              <Col md={3} key={p.id} className="mb-4">
                <ProductCard product={p} addToCart={addToCart} />
              </Col>
            ))
          ) : (
            <p className="text-center">Loading products or please run json-server...</p>
          )}
        </Row>
      </Container>

      {/* Features Section */}
      <div className="bg-dark py-5 mt-5 border-top border-secondary">
        <Container>
            <h2 className="text-center text-light mb-5">Why Choose ShopX?</h2>
            <Row className="text-center">
                <Col md={4} className="mb-4">
                    <div className="p-4 bg-secondary bg-opacity-10 rounded-3 h-100">
                        <i className="bi bi-truck display-4 text-primary mb-3 d-block"></i>
                        <h4 className="text-light">Fast Delivery</h4>
                        <p className="text-secondary mb-0">Get your gadgets delivered to your doorstep within 24 hours.</p>
                    </div>
                </Col>
                <Col md={4} className="mb-4">
                    <div className="p-4 bg-secondary bg-opacity-10 rounded-3 h-100">
                        <i className="bi bi-shield-check display-4 text-primary mb-3 d-block"></i>
                        <h4 className="text-light">Secure Payment</h4>
                        <p className="text-secondary mb-0">100% secure payment with trusted global gateways.</p>
                    </div>
                </Col>
                <Col md={4} className="mb-4">
                    <div className="p-4 bg-secondary bg-opacity-10 rounded-3 h-100">
                        <i className="bi bi-headset display-4 text-primary mb-3 d-block"></i>
                        <h4 className="text-light">24/7 Support</h4>
                        <p className="text-secondary mb-0">Our expert team is here to help you anytime, anywhere.</p>
                    </div>
                </Col>
            </Row>
        </Container>
      </div>
    </>
  )
}
