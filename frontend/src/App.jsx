import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import ResearchCenter from './pages/ResearchCenter';
import Help from './pages/Help';
import PatientDetail from './pages/PatientDetail';
import AddPatient from './pages/AddPatient';
import NewTest from './pages/NewTest';
import TestAnalysis from './pages/TestAnalysis';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-slate-800">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/researchcenter" element={<ResearchCenter />} />
          <Route path="/help" element={<Help />} />
          <Route path="/patients/:id" element={<PatientDetail />} />
          <Route path="/patients/add" element={<AddPatient />} />
          <Route path="/patients/:id/tests/new" element={<NewTest />} />
          <Route path="/patients/:id/tests/:testId/analyze" element={<TestAnalysis />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
