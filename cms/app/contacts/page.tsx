'use client'

import { useEffect, useState } from 'react'
import axios from 'axios'
import ContactList from '@/components/ContactList'
import ContactForm from '@/components/ContactForm'
import { Contact } from '@/lib/types'

export default function ContactPage() {
  const [contacts, setContacts] = useState<Contact[]>([])
  const [editingContact, setEditingContact] = useState<Contact | null>(null)

  useEffect(() => {
    fetchContacts()
  }, [])

  const fetchContacts = async () => {
    try {
      const res = await axios.get('/api/contacts')
      setContacts(res.data)
    } catch (error) {
      console.error('Failed to fetch contacts', error)
    }
  }

  const handleSave = () => {
    setEditingContact(null)
    fetchContacts()
  }

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">My Contacts</h1>
      <ContactForm contact={editingContact} onSave={handleSave} />
      <ContactList contacts={contacts} onEdit={setEditingContact} onDelete={fetchContacts} />
    </div>
  )
}