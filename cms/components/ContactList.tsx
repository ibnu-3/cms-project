'use client'

import axios from 'axios'
import { Contact } from '@/lib/types'

interface Props {
  contacts: Contact[]
  onEdit: (contact: Contact) => void
  onDelete: () => void
}

export default function ContactList({ contacts, onEdit, onDelete }: Props) {
  const handleDelete = async (id: string) => {
    if (confirm('Are you sure?')) {
      try {
        await axios.delete(`/api/contacts/${id}`)
        onDelete()
      } catch (error) {
        alert('Failed to delete contact')
      }
    }
  }
  console.log(contacts)
  return (
    <p>om</p>
  )

//   return contacts.length === 0 ? (<div>No products is found</div>): (
//     <ul className="space-y-2">
//       {contacts.map((contact) => (
//         <li key={contact.id} className="flex justify-between items-center p-4 border">
//           <div>
//             <p className="font-bold">{contact.name}</p>
//             <p>{contact.email}</p>
//             {contact.phone && <p>{contact.phone}</p>}
//           </div>
//           <div>
//             <button
//               onClick={() => onEdit(contact)}
//               className="bg-yellow-500 text-white px-2 py-1 mr-2"
//             >
//               Edit
//             </button>
//             <button
//               onClick={() => handleDelete(contact.id)}
//               className="bg-red-500 text-white px-2 py-1"
//             >
//               Delete
//             </button>
//           </div>
//         </li>
//       ))}
//     </ul>
//   )
}