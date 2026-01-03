import { Card, Button } from 'react-bootstrap'

export default function ProductCard({ product, addToCart }) {
  return (
    <Card className="product-card h-100">
      <Card.Img src={product.image} className="card-img" />
      <Card.Body className="card-body d-flex flex-column">
        <Card.Title className="card-title">{product.name}</Card.Title>
        <Card.Text className="card-text">₹{product.price}</Card.Text>
        <Button variant="primary" className="mt-auto w-100" onClick={() => addToCart(product)}>Add to Cart</Button>
      </Card.Body>
    </Card>
  )
}
