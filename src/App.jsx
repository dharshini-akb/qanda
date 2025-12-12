import { Routes, Route, Navigate } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import Home from './pages/Home.jsx'
import AllQuestions from './pages/AllQuestions.jsx'
import AskQuestion from './pages/AskQuestion.jsx'
import QuestionView from './pages/QuestionView.jsx'
import Login from './pages/Login.jsx'
import Register from './pages/Register.jsx'
import Profile from './pages/Profile.jsx'
import { AuthProvider, useAuth } from './context/AuthContext.jsx'

const PrivateRoute = ({ children }) => {
  const { token } = useAuth()
  return token ? children : <Navigate to="/login" replace />
}

const App = () => {
  return (
    <AuthProvider>
      <div className="app">
        <Navbar />
        <div className="content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/questions" element={<AllQuestions />} />
            <Route path="/ask" element={<PrivateRoute><AskQuestion /></PrivateRoute>} />
            <Route path="/question/:id" element={<QuestionView />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/profile" element={<PrivateRoute><Profile /></PrivateRoute>} />
          </Routes>
        </div>
        <Footer />
      </div>
    </AuthProvider>
  )
}

export default App
