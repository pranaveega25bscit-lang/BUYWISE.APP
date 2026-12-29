import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { LanguageProvider } from './context/LanguageContext';
import Navbar from './components/Navbar';
import PwaStatus from './components/PwaStatus';
import ScrollToTop from './components/ScrollToTop';
import Footer from './components/Footer';
import Home from './pages/Home';
import Learn from './pages/Learn';
import Quizzes from './pages/Quizzes';
import QuizDetail from './pages/QuizDetail';
import Dashboard from './pages/Dashboard';
import Admin from './pages/Admin';
import Login from './pages/Login';
import Register from './pages/Register';
import ComplaintGenerator from './pages/ComplaintGenerator';

export default function App() {
  return (
    <LanguageProvider>
      <AuthProvider>
        <BrowserRouter>
          <a className="skip-link" href="#main-content">Skip to content</a>
          <Navbar />
          <PwaStatus />
          <main className="main" id="main-content">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/learn" element={<Learn />} />
              <Route path="/quizzes" element={<Quizzes />} />
              <Route path="/quiz/:topicId" element={<QuizDetail />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/admin" element={<Admin />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/complaint" element={<ComplaintGenerator />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
          <Footer />
          <ScrollToTop />
        </BrowserRouter>
      </AuthProvider>
    </LanguageProvider>
  );
}
