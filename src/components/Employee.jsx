import React, { useState } from 'react'

const Employee = () => {
  const [formData, setFormData] = useState({ firstName: '',lastName: '',jobTitle: '', jobDescription: '', jobRole: ''
  })

  const [users, setUsers] = useState([])
  const [showForm, setShowForm] = useState(true)
  const [editIndex, setEditIndex] = useState(null)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({...prev,[name]: value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    if (editIndex !== null) {
      const updatedUsers = [...users]
      updatedUsers[editIndex] = formData
      setUsers(updatedUsers)
      setEditIndex(null)
    } else {
      setUsers((prev) => [...prev, formData])
    }

    setFormData({
      firstName: '',
      lastName: '',
      jobTitle: '',
      jobDescription: '',
      jobRole: ''
    })
    setShowForm(false)
  }

  const handleEdit = (index) => {
    setFormData(users[index])
    setEditIndex(index)
    setShowForm(true)
  }

  const handleDelete = (index) => {
    const filtered = users.filter((_, i) => i !== index)
    setUsers(filtered)
  }

  return (
    <div className='employee'>
      <h1>Employee Management</h1>
      <br />

      {showForm ? (
        <form onSubmit={handleSubmit}>
          <div>
            <input
              type="text"
              name="firstName"
              placeholder="First Name"
              value={formData.firstName}
              onChange={handleChange}
            />
            <br/>
            <input
              type="text"
              name="lastName"
              placeholder="Last Name"
              value={formData.lastName}
              onChange={handleChange}
            />
          </div>
          <br />
          <input
            type="text"
            name="jobTitle"
            placeholder="Job Title"
            value={formData.jobTitle}
            onChange={handleChange}
          />
          <br />
          <input
            type="text"
            name="jobDescription"
            placeholder="Job Description"
            value={formData.jobDescription}
            onChange={handleChange}
          />
          <br />
          <input
            type="text"
            name="jobRole"
            placeholder="Job Role"
            value={formData.jobRole}
            onChange={handleChange}
          />
          <br />
          <button className="btns"  type="submit">{editIndex !== null ? 'Update' : 'Submit'}</button>
        </form>
      ) : (
        <>
          <h2>Employee Table</h2>
          {users.length > 0 ? (
            <table border="1" cellPadding="10" style={{padding: "2%", margin:"2%"}} >
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Job Title</th>
                  <th>Job Description</th>
                  <th>Job Role</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.map((emp, index) => (
                  <tr key={index}>
                    <td>{emp.firstName} {emp.lastName}</td>
                    <td>{emp.jobTitle}</td>
                    <td>{emp.jobDescription}</td>
                    <td>{emp.jobRole}</td>
                    <td>
                      <button  className="btns"onClick={() => handleEdit(index)} >Edit</button>
                      <button  className="btns"onClick={() => handleDelete(index)} >Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <p>No employees added yet.</p>
          )}
          <br />
          <button className="btns"onClick={() => setShowForm(true)}
            >Add New Employee</button>
        </>
      )}
    </div>
  )
}

export default Employee
