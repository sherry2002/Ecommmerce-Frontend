import React from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';

const Error = () => {
  const navigate = useNavigate();

  const handleGoBack = () => {
    if (navigate(-1)) {
      navigate(-1);
    } else {
      navigate('/');
    }
  };

  return (
    <Container className="text-center d-flex flex-column justify-content-center" style={{ minHeight: '100vh' }}>
      <Row>
        <Col>
          <h1 className="display-1 text-danger">404</h1>
          <h2 className="mb-4">Page Not Found</h2>
          <p className="mb-5">
            Sorry, the page you are looking for does not exist. It might have been moved or deleted.
          </p>
          <Button className="me-3" variant="primary" onClick={()=>handleGoBack()}>
            Go Back
          </Button>
          <Button variant="secondary" onClick={() => navigate('/')}>
            Go to Homepage
          </Button>
        </Col>
      </Row>
    </Container>
  );
};

export default Error;
