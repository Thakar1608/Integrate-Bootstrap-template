import React, { useState } from 'react'
import { Container, Card, Form, Button } from 'react-bootstrap'
import { useNavigate } from 'react-router-dom'

export default function Login(){
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const navigate = useNavigate()

  const handleSubmit = (e) =>{
    e.preventDefault()
    // Dummy login
    alert('Logged in (demo)')
    navigate('/')
  }

  return (
    <Container style={{maxWidth:480}}>
      <Card className="card-custom p-4 mt-5">
        <h4 className="mb-3">Login to your account</h4>
        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-3">
            <Form.Label>Email</Form.Label>
            <Form.Control type="email" placeholder="you@example.com" value={email} onChange={(e)=>setEmail(e.target.value)} required />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>Password</Form.Label>
            <Form.Control type="password" placeholder="Password" value={password} onChange={(e)=>setPassword(e.target.value)} required />
          </Form.Group>
          <Button variant="primary" type="submit">Login</Button>
        </Form>
      </Card>
    </Container>
  )
}
