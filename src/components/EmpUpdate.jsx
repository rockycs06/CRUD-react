import React, { useEffect, useState } from 'react'
import { Button, Container, Form } from 'react-bootstrap'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { toast } from 'react-toastify'

const EmpUpdate = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    city: ''
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch(`http://localhost:8000/employees/${id}`)
      .then(res => res.json())
      .then(data => {
        setFormData(data)
        setLoading(false)
      })
      .catch(err => {
        console.log(err)
        setLoading(false)
      })
  }, [id])

  const handleSubmit = (e) => {
    e.preventDefault()

    fetch(`http://localhost:8000/employees/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(formData)
    })
      .then(res => res.json())
      .then(() => {
        toast.success('Employee updated successfully')
        navigate('/')
      })
      .catch(() => toast.error('Failed to update employee'))
  }

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData({ ...formData, [name]: value })
  }

  if (loading) {
    return (
      <Container className='d-flex justify-content-center align-items-center' style={{ height: '100vh' }}>
        <h2>Loading...</h2>
      </Container>
    )
  }

  return (
    <Container className='d-flex justify-content-center align-items-center' style={{ height: '100vh' }}>
      <Form className='w-50' onSubmit={handleSubmit}>
        <h1 className='text-center text-success mb-4'>Update Employee</h1>

        <Form.Group className="mb-3">
          <Form.Label>Name</Form.Label>
          <Form.Control
            type="text"
            name="name"
            value={formData.name}
            onChange={handleInputChange}
            placeholder="Enter name"
            required
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Email</Form.Label>
          <Form.Control
            type="email"
            name="email"
            value={formData.email}
            onChange={handleInputChange}
            placeholder="Enter email"
            required
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>City</Form.Label>
          <Form.Control
            type="text"
            name="city"
            value={formData.city}
            onChange={handleInputChange}
            placeholder="Enter city"
            required
          />
        </Form.Group>

        <div className='text-center'>
          <Button variant="primary" type="submit" className='me-2'>
            Update Employee
          </Button>
          <Link to="/" className='btn btn-secondary'>
            Cancel
          </Link>
        </div>
      </Form>
    </Container>
  )
}

export default EmpUpdate
