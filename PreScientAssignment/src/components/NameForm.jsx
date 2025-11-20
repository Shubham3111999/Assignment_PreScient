import { useState } from 'react'
import './NameForm.css'

function NameForm() {
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')

  return (
    <div className="name-form">
      <h2>Assignment 2</h2>
      <div className="form-group">
        <label>Enter your firstname:</label>
        <input
          type="text"
          value={firstName}
          onChange={(e) => setFirstName(e.target.value)}
          placeholder="First name"
          className="name-input"
        />
      </div>
      <div className="form-group">
        <label>Enter your lastname:</label>
        <input
          type="text"
          value={lastName}
          onChange={(e) => setLastName(e.target.value)}
          placeholder="Last name"
          className="name-input"
        />
      </div>
    </div>
  )
}

export default NameForm
