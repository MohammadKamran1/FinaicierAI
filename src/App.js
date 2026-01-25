import WelcomeUI from './pages/WelcomeUI';
import { Routes, Route } from 'react-router-dom';
import Dashboard from "./pages/Dashboard";
import Orders from './pages/Orders';
import Invoices from './pages/Invoices';
import LayoutUI from './pages/LayoutUI';

const App = () => {

  return (
    <div className="">
      <Routes>
        <Route path="/" element={<WelcomeUI />} />

        <Route element={<LayoutUI />}>
          <Route path="/app/dashboard" element={<Dashboard/>} />
          <Route path="/app/orders" element={<Orders/>} />
          <Route path="/app/invoices" element={<Invoices/>} />
          <Route path="/app/askAi" element={<Invoices/>} />
        </Route>
      </Routes>
    </div>
  )
}

export default App
