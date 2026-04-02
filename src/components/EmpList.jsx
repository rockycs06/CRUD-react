import React, { useEffect, useState } from 'react'
import { Container } from 'react-bootstrap'
import Table from 'react-bootstrap/Table'
import Button from 'react-bootstrap/Button'
import { Link, useNavigate } from 'react-router-dom'

const EmpList = () => {

  const [employees, setEmployees] = useState([])
  const navigate = useNavigate()


  useEffect(() => {
    fetch("http://localhost:8000/employees")
      .then(res => res.json())
      .then(data => setEmployees(data))
      .catch(err => console.log(err))
  }, [])


  const deleteEmployeeBasedonId = (id) => {
    if (window.confirm("Are you sure to delete?")) {
      fetch("http://localhost:8000/employees/" + id, {
        method: "DELETE"
      })
        .then(() => {
          alert("Employee deleted successfully")
          setEmployees(employees.filter(emp => emp.id !== id))
        })
        .catch(() => alert("Employee not deleted"))
    }
  }

  return (
    <Container className='w-100'>
      <h1 className='text-center mt-2 text-success fw-bold text-decoration-underline'>
        List Of Employees
      </h1>


      <Link to="/create" className='btn btn-primary mt-3'>
        Add Employee(+)
      </Link>

      <Table striped bordered hover className='mt-4'>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>City</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {employees.length > 0 ? (
            employees.map((item) => (
              <tr key={item.id}>
                <td>{item.id}</td>
                <td>{item.name}</td>
                <td>{item.email}</td>
                <td>{item.city}</td>

                <td>

                  <Button
                    variant="info"
                    className="me-2"
                    onClick={() => navigate(`/view/${item.id}`)}
                  >
                    View
                  </Button>

                  <Button
                    variant="warning"
                    className="me-2"
                    onClick={() => navigate(`/update/${item.id}`)}
                  >
                    Update
                  </Button>


                  <Button
                    variant="danger"
                    onClick={() => deleteEmployeeBasedonId(item.id)}
                  >
                    Delete
                  </Button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="5" className="text-center">
                No Data Found
              </td>
            </tr>
          )}
         
        </tbody>
      </Table>
    </Container>
  )
}

export default EmpList