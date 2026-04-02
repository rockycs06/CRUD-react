import React from 'react'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import EmpList from './components/EmpList';
import EmpCreate from './components/EmpCreate';
import EmpUpdate from './components/EmpUpdate';
import EmpView from './components/EmpView';

const App = () => {
  return (
    <BrowserRouter>
    <ToastContainer/>
      <Routes>
        <Route path="/" element={<EmpList />} />
        <Route path="/create" element={<EmpCreate />} />
        <Route path="/update/:id" element={<EmpUpdate />} />
        <Route path="/view/:id" element={<EmpView />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
