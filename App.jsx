import { useState } from 'react'
import { useContactStore } from './useContactStore'

export default function App() {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const { contacts, addContact, deleteContact } = useContactStore()

  const handleAdd = (e) => {
    e.preventDefault()
    if (name && phone) {
      addContact(name, phone)
      setName('')
      setPhone('')
    }
  }

  return (
    <div>
      <h1>Контакты</h1>

      <form onSubmit={handleAdd}>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Имя"
        />
        <input
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="Телефон"
        />
        <button type="submit">Добавить</button>
      </form>

      {contacts.map((c) => (
        <div key={c.id}>
          {c.name} — {c.phone}
          <button onClick={() => deleteContact(c.id)}>Удалить</button>
        </div>
      ))}
    </div>
  )
}

