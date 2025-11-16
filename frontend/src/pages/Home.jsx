import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FaPlus, FaUser, FaTrash } from 'react-icons/fa6';

export default function Home() {
  const [patients, setPatients] = useState([]);

  useEffect(() => {
    // loading patient database from localStorage
    const patientStorage = localStorage.getItem("patients");
    if (patientStorage) {
      setPatients(JSON.parse(patientStorage));
    }
  }, []);

  const clearData = () => {
    if (window.confirm('Are you sure you want to clear all patient data? This action cannot be undone.')) {
      localStorage.clear(); 
      setPatients([]);
    }
  };

  return (
    <div className="min-h-screen p-6 ">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent mb-4">
            Patient Database
          </h1>
          <p className="text-gray-400 text-lg">Manage and track patient records efficiently</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="card text-center">
            <div className="text-3xl font-bold text-blue-400 mb-2">{patients.length}</div>
            <div className="text-gray-300">Total Patients</div>
          </div>
          <div className="card text-center">
            <div className="text-3xl font-bold text-green-400 mb-2">
              {patients.filter(p => p.age < 50).length}
            </div>
            <div className="text-gray-300">Under 50</div>
          </div>
          <div className="card text-center">
            <div className="text-3xl font-bold text-purple-400 mb-2">
              {patients.filter(p => p.age >= 50).length}
            </div>
            <div className="text-gray-300">50 & Over</div>
          </div>
        </div>

        {/* Patient Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {patients.length > 0 ? (
            patients.map((patient, i) => (
              <Link 
                key={i}
                to={`/patients/${i}`} 
                className="card hover:scale-105 transition-all duration-300 hover:shadow-2xl group cursor-pointer"
              >
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                    <FaUser className="text-white text-lg" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-white group-hover:text-blue-300 transition-colors">
                      {patient.name}
                    </h3>
                    <div className="text-gray-400 text-sm">
                      Age: {patient.age} • {patient.sex === 1 ? 'Male' : 'Female'}
                    </div>
                    <div className="text-gray-500 text-xs">
                      BMI: {patient.bmi} • {patient.state}
                    </div>
                  </div>
                </div>
              </Link>
            ))
          ) : (
            <div className="col-span-full">
              <div className="card text-center py-12">
                <FaUser className="text-6xl text-gray-500 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-300 mb-2">No Patients Yet</h3>
                <p className="text-gray-500 mb-6">Start by adding your first patient to the database</p>
                <Link to="/patients/add" className="btn-primary">
                  <FaPlus className="text-sm" style={{ marginRight: '0.5rem' }} />
                  <span>Add First Patient</span>
                </Link>
              </div>
            </div>
          )}
          
          {/* Add Patient Card */}
          {patients.length > 0 && (
            <Link 
              to="/patients/add"
              className="card hover:scale-105 transition-all duration-300 hover:shadow-2xl border-dashed border-2 border-gray-500 hover:border-blue-400 flex items-center justify-center py-12 group cursor-pointer"
              style={{ borderStyle: 'dashed', borderWidth: '2px', borderColor: '#6b7280' }}
            >
              <div className="text-center">
                <FaPlus className="text-4xl text-gray-500 group-hover:text-blue-400 mx-auto mb-3 transition-colors" />
                <div className="text-gray-400 group-hover:text-blue-300 font-medium transition-colors">
                  Add New Patient
                </div>
              </div>
            </Link>
          )}
        </div>

        {/* Actions */}
        {patients.length > 0 && (
          <div className="flex justify-center space-x-4">
            <Link to="/patients/add" className="btn-primary">
              <FaPlus style={{ marginRight: '0.5rem' }} />
              Add New Patient
            </Link>
            <button onClick={clearData} className="btn-danger">
              <FaTrash style={{ marginRight: '0.5rem' }} />
              Clear All Data
            </button>
          </div>
        )}
      </div>
    </div>
  );
}