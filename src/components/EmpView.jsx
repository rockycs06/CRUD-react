import React, { useEffect, useState } from 'react'
import { Container, Card } from 'react-bootstrap'
import { Link, useParams } from 'react-router-dom'

const EmpView = () => {
  const { id } = useParams()
  const [employee, setEmployee] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch(`http://localhost:8000/employees/${id}`)
      .then(res => res.json())
      .then(data => {
        setEmployee(data)
        setLoading(false)
      })
      .catch(err => {
        console.log(err)
        setLoading(false)
      })
  }, [id])

  if (loading) {
    return (
      <Container className='d-flex justify-content-center align-items-center' style={{ height: '100vh' }}>
        <h2>Loading...</h2>
      </Container>
    )
  }

  if (!employee) {
    return (
      <Container className='d-flex justify-content-center align-items-center' style={{ height: '100vh' }}>
        <h2>Employee not found</h2>
      </Container>
    )
  }

  return (
    <Container className='d-flex justify-content-center align-items-center' style={{ height: '100vh' }}>
      <Card style={{ width: '400px' }}>
        <Card.Header className='text-center bg-success text-white'>
          <h3>Employee Details</h3>
        </Card.Header>
        <Card.Body>
          <p><strong>ID:</strong> {employee.id}</p>
          <p><strong>Name:</strong> {employee.name}</p>
          <p><strong>Email:</strong> {employee.email}</p>
          <p><strong>City:</strong> {employee.city}</p>
          {employee.department && <p><strong>Department:</strong> {employee.department}</p>}
        </Card.Body>
        <Card.Footer className='text-center'>
          <Link to="/" className='btn btn-secondary'>Back to List</Link>
        </Card.Footer>
      </Card>
    </Container>
  )
}

export default EmpView
