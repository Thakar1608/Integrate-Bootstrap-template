import { Container, Row, Col } from 'react-bootstrap'
import ProductCard from '../components/ProductCard'

export default function Products({ addToCart, products }) {
  return (
    <Container className="mt-4">
      <h2 className="text-light mb-4">All Products</h2>
      <Row>
        {products.length > 0 ? (
          products.map(p => (
            <Col md={3} key={p.id} className="mb-4">
              <ProductCard product={p} addToCart={addToCart} />
            </Col>
          ))
        ) : (
          <p className="text-center text-light">Loading products...</p>
        )}
      </Row>
    </Container>
  )
}
