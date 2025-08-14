import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import ResetPassword from './pages/ResetPassword';
import Pricing from './pages/Pricing';
import Builder from './pages/Builder';
import Dashboard from './pages/Dashboard';
import AIFeatures from './pages/AIFeatures';
import Header from './components/Header';
import Footer from './components/Footer';

function App() {
    return (
        <Router>
            <Header />
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/reset-password" element={<ResetPassword />} />
                <Route path="/pricing" element={<Pricing />} />
                <Route path="/builder" element={<Builder />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/ai-features" element={<AIFeatures />} />
            </Routes>
            <Footer />
        </Router>
    );
}

export default App;
