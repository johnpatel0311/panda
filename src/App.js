import { BrowserRouter, Routes, Route } from "react-router-dom";
import './App.css';
import Header from './components/layouts/header.jsx';
import Login from './components/pages/login.jsx';
import Signup from './components/pages/signup.jsx';
import Dashboard from './components/pages/dashboard.jsx';

function App() {
  return (
     <BrowserRouter>
        <Header />
        <Routes>
          <Route path="/login" element={<Login />} exactly />
          <Route path="/signup" element={<Signup />} exactly />
          <Route path="/dashboard" element={<Dashboard />} exactly />
        </Routes>
      </BrowserRouter>
  );
}

export default App;
