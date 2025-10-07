import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import TeacherList from './components/TeacherList';
import TeacherForm from './components/TeacherForm';
import TeacherPositionList from './components/TeacherPositionList';
import TeacherPositionForm from './components/TeacherPositionForm';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Navbar />
        <div className="main-content">
          <Routes>
            <Route path="/" element={<TeacherList />} />
            <Route path="/create-teacher" element={<TeacherForm />} />
            <Route path="/positions" element={<TeacherPositionList />} />
            <Route path="/create-position" element={<TeacherPositionForm />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
