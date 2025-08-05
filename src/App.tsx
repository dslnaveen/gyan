import {BrowserRouter as Router, Routes, Route} from 'react-router-dom'
import Home from './pages/Home'
import DoctorProfile from './pages/DoctorProfile'
import AppointmentForm from './components/AppointmentForm'

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/doctor/:id" element={<DoctorProfile />} />
        <Route path="/book/:id" element={<AppointmentForm />} />
      </Routes>
    </Router>
  )
}
export default App
