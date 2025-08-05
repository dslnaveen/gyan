import {useState} from 'react'

interface Props {
  onSubmit: () => void
}

const AppointmentForm = ({onSubmit}: Props) => {
  const [form, setForm] = useState({name: '', email: '', datetime: ''})

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (form.name && form.email && form.datetime) {
      alert('Appointment booked!')
      onSubmit()
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 border p-4 rounded mt-4">
      <input
        placeholder="Patient Name"
        className="border p-2 w-full"
        value={form.name}
        onChange={e => setForm({...form, name: e.target.value})}
      />
      <input
        placeholder="Email"
        type="email"
        className="border p-2 w-full"
        value={form.email}
        onChange={e => setForm({...form, email: e.target.value})}
      />
      <input
        type="datetime-local"
        className="border p-2 w-full"
        value={form.datetime}
        onChange={e => setForm({...form, datetime: e.target.value})}
      />
      <button
        type="submit"
        className="bg-blue-600 text-white px-4 py-2 rounded"
      >
        Book
      </button>
    </form>
  )
}

export default AppointmentForm
