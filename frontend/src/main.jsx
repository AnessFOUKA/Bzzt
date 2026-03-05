import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import App from './App.jsx'
import SignIn from './signIn.jsx'
import SignUp from './signUp.jsx'
import GoogleCallback from './googleCallback.jsx'

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <Routes>
      <Route path='/' element={<App />}></Route>
      <Route path="/signIn" element={<SignIn />}></Route>
      <Route path="/signUp" element={<SignUp />}></Route>
      <Route path="/auth/callback" element={<GoogleCallback/>}></Route>
    </Routes>
  </BrowserRouter>
)
