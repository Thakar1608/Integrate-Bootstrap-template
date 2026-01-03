import React from 'react'
import { Row, Col, Button } from 'react-bootstrap'

export default function CartItem({item, onUpdate, onRemove}){
  return (
    <Row className="align-items-center mb-3 card-custom p-3">
      <Col xs={3} md={2}>
        <img src={item.image} alt={item.name} className="img-fluid rounded" />
      </Col>
      <Col xs={6} md={7}>
        <div className="fw-bold">{item.name}</div>
        <div className="text-muted small">${item.price.toFixed(2)}</div>
      </Col>
      <Col xs={3} md={3} className="text-end">
        <div className="d-flex justify-content-end align-items-center quantity-control">
          <Button variant="outline-light" size="sm" onClick={()=>onUpdate(item.id, item.qty-1)}>-</Button>
          <div className="px-3">{item.qty}</div>
          <Button variant="outline-light" size="sm" onClick={()=>onUpdate(item.id, item.qty+1)}>+</Button>
        </div>
        <div className="mt-2">
          <Button size="sm" variant="danger" onClick={()=>onRemove(item.id)}><i className="bi bi-trash"></i></Button>
        </div>
      </Col>
    </Row>
  )
}
