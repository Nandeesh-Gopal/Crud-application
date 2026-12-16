import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import Register from './Register.jsx'
import Login from './pages/Login.jsx'
import ProtectedRoute from './pages/ProtectedRoute.jsx'
import {BrowserRouter, Route, Routes} from "react-router-dom"
import Alldata from './pages/alldata.jsx'
import Dashboard from './pages/Dashboard.jsx'
import DynamicForm from './pages/DynamicForm.jsx'
import Student from './pages/Student.jsx'
import Useeffect from './pages/useeffect.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dynamicform" element={<DynamicForm/>}/>
        <Route path="/useeffect" element={<Useeffect/>}/>
        <Route element={<ProtectedRoute />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/alldata" element={<Alldata />} />
          <Route path="/student" element={<Student />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)
