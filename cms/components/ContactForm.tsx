'use client'

import { useState, useEffect } from 'react'
import axios from 'axios'
import { Contact } from '@/lib/types'

interface Props {
  contact: Contact | null
  onSave: () => void
}

export default function ContactForm({ contact, onSave }: Props) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')

  useEffect(() => {
    if (contact) {
      setName(contact.name)
      setEmail(contact.email)
      setPhone(contact.phone || '')
    }
  }, [contact])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      if (contact) {
        await axios.put(`/api/contacts/${contact.id}`, { name, email, phone })
      } else {
        await axios.post('/api/contacts', { name, email, phone })
      }
      setName('')
      setEmail('')
      setPhone('')
      onSave()
    } catch (error) {
      alert('Failed to save contact')
    }
  }

  return (
    <form onSubmit={handleSubmit} className="mb-4">
      <input
        type="text"
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="w-full p-2 border mb-2"
        required
      />
      <input
       type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full p-2 border mb-2"
            required
          />
          <input
            type="tel"
            placeholder="Phone (optional)"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full p-2 border mb-2"
          />
          <button type="submit" className="w-full bg-blue-500 text-white p-2">
            {contact ? 'Update Contact' : 'Add Contact'}
          </button>
        </form>
      )
    }