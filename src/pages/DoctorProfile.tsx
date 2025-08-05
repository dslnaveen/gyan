import {useParams} from 'react-router-dom'
import {useEffect, useState} from 'react'
import {Doctor} from '../types/doctor'
import AppointmentForm from '../components/AppointmentForm'

const DoctorProfile = () => {
  const {id} = useParams()
  const [doctor, setDoctor] = useState<Doctor | null>(null)

  useEffect(() => {
    fetch('/doctorData.json')
      .then(res => res.json())
      .then(data => setDoctor(data.find((d: Doctor) => d.id === id)))
  }, [id])

  if (!doctor) return <p className="p-4">Loading...</p>

  return (
    <div className="p-4">
      <img src={doctor.image} className="w-60 rounded mb-4" alt={doctor.name} />
      <h1 className="text-2xl font-bold">{doctor.name}</h1>
      <p className="text-lg">{doctor.specialization}</p>
      <p className="text-sm text-gray-600">{doctor.status}</p>
      <h2 className="text-xl mt-4">Availability:</h2>
      <ul className="list-disc ml-5">
        {doctor.schedule.length > 0 ? (
          doctor.schedule.map((s, i) => <li key={i}>{s}</li>)
        ) : (
          <li>No available slots</li>
        )}
      </ul>
      <AppointmentForm onSubmit={() => console.log('Appointment Booked')} />
    </div>
  )
}

export default DoctorProfile
