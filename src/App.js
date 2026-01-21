import WelcomeUI from './pages/WelcomeUI';
import { Routes, Route } from 'react-router-dom';
import Dashboard from './pages/Dashboard';

const App = () => {

  return (
    <div className="">
      <Routes>
        <Route path="/" element={<WelcomeUI />} />
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
    </div>
  )
}

export default App
