import Row from 'react-bootstrap/Row';
import Card from 'react-bootstrap/Card';
import Col from 'react-bootstrap/Col';
import Desktop from '../jsonsfilea/Desktop.json';
import './desktop.css';
import React from 'react'

const Desktops = () => {
  return (
    <Row xs={1} md={2} className="g-3 mt-2">
    {Desktop.map((card) => (
      <Col key={card.id}>
        <Card>
          <Card.Img variant="top" src={card.imageSrc} />
          <Card.Body>
            <Card.Title>{card.title}</Card.Title>
            <Card.Text>{card.content}</Card.Text>
          </Card.Body>
        </Card>
      </Col>
    ))}
  </Row>
 
  )
}

export default Desktops
