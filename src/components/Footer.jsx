import React from 'react'
import { Container } from 'react-bootstrap'

export default function Footer(){
  return (
    <footer className="mt-5 footer">
      <Container className="text-center">
        <p className="mb-1">© {new Date().getFullYear()} NovaShop — Modern e-commerce UI</p>
        <small>Built with <i className="bi bi-bootstrap"></i> & <i className="bi bi-braces"></i></small>
      </Container>
    </footer>
  )
}
