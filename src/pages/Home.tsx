import React, { useState, useEffect } from 'react';
import doctorData from '../data/doctorData.json';
import DoctorCard from '../components/DoctorCard';
import { Doctor } from '../types/doctor';
import { useNavigate } from 'react-router-dom';

const Home: React.FC = () => {
  const [search, setSearch] = useState('');
  const [filteredDoctors, setFilteredDoctors] = useState<Doctor[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    const filtered = doctorData.filter((doctor) =>
      doctor.name.toLowerCase().includes(search.toLowerCase()) ||
      doctor.specialization.toLowerCase().includes(search.toLowerCase())
    );
    setFilteredDoctors(filtered);
  }, [search]);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Find a Doctor</h1>
      <input
        type="text"
        placeholder="Search by name or specialization"
        className="p-2 border w-full mb-6"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <div className="grid md:grid-cols-3 gap-6">
        {filteredDoctors.map((doctor) => (
          <DoctorCard
            key={doctor.id}
            doctor={doctor}
            onClick={() => navigate(`/doctor/${doctor.id}`)}
          />
        ))}
      </div>
    </div>
  );
};

export default Home;
