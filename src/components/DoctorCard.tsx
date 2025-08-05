import {Doctor} from '../types/doctor'
import {Link} from 'react-router-dom'

const DoctorCard = ({doctor}: {doctor: Doctor}) => (
  <Link
    to={`/doctor/${doctor.id}`}
    className="border p-4 rounded shadow hover:bg-gray-50"
  >
    <img
      src={doctor.image}
      alt={doctor.name}
      className="w-full h-40 object-cover rounded"
    />
    <h2 className="text-xl font-semibold mt-2">{doctor.name}</h2>
    <p>{doctor.specialization}</p>
    <span className="text-sm text-green-600">{doctor.status}</span>
  </Link>
)

export default DoctorCard
