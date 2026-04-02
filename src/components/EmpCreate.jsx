import React, { useState } from 'react'
import { Button, Container } from 'react-bootstrap'
import Form from 'react-bootstrap/Form';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

const EmpCreate = () => {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    city: ""
  });

  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    fetch("http://localhost:8000/employees", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(formData)
    })
    .then(res => res.json())
    .then(() => {
      toast.success("Form submitted successfully ");
      navigate("/");
    })
    .catch(() => toast.error("Form not submitted "));
  }

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  }

  return (
    <Container className='w-100 d-flex align-items-center justify-content-center' style={{ height: "100vh" }}>
      <Form className='w-50 h-50' onSubmit={handleSubmit}>
        <h1 className='text-center text-success'>Create Employee</h1>

        <Form.Group className="mb-3">
          <Form.Label className='fs-5'>User name</Form.Label>
          <Form.Control
            className='fs-5'
            type="text"
            placeholder="Enter name"
            name="name"
            value={formData.name}
            onChange={handleInputChange}
            required
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label className='fs-5'>Email address</Form.Label>
          <Form.Control
            className='fs-5'
            type="email"
            placeholder="name@example.com"
            name="email"
            value={formData.email}
            onChange={handleInputChange}
            required
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label className='fs-5'>City</Form.Label>
          <Form.Control
            className='fs-5'
            type="text"
            placeholder="Enter city"
            name="city"
            value={formData.city}
            onChange={handleInputChange}
            required
          />
        </Form.Group>

        <Button variant="outline-primary" type="submit">
          Create Employee
        </Button>

        <Link to="/" className='btn btn-outline-warning ms-3'>
          Back to Home page
        </Link>
      </Form>
    </Container>
  )
}

export default EmpCreate;