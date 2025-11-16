import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { FaPlus, FaUser, FaCalendar, FaArrowLeft, FaXRay } from 'react-icons/fa6';

export default function PatientDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [patient, setPatient] = useState(null);
  const [tests, setTests] = useState([]);

  useEffect(() => {
    if (!id) return;

    // parsing patient JSON data from localStorage
    const patientStorage = localStorage.getItem("patients");
    if (!patientStorage) return;
    const patientData = JSON.parse(patientStorage);
    setPatient(patientData[id]);

    // parsing test JSON data from localStorage
    const testData = localStorage.getItem(`patient-${id}`);
    if (!testData) return;
    setTests(JSON.parse(testData));
  }, [id]);

  if (!patient) {
    return (
      <div className="min-h-screen p-6 flex items-center justify-center">
        <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl shadow-xl p-6 text-center">
          <h2 className="text-2xl font-semibold text-gray-300 mb-4">Patient Not Found</h2>
          <p className="text-gray-400 mb-6">The requested patient record could not be found.</p>
          <Link to="/" className="px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold rounded-lg shadow-lg hover:from-blue-600 hover:to-purple-700 transform hover:scale-105 transition-all duration-200">
            Back to Patients
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center mb-8">
          <button 
            onClick={() => navigate('/')}
            className="px-6 py-3 bg-gradient-to-r from-gray-600 to-gray-700 text-white font-semibold rounded-lg shadow-lg hover:from-gray-700 hover:to-gray-800 transform hover:scale-105 transition-all duration-200 mr-4 flex items-center"
          >
            <FaArrowLeft className="mr-2" />
            Back
          </button>
          <div className="flex items-center">
            <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center mr-4">
              <FaUser className="text-white text-2xl" />
            </div>
            <div>
              <h1 className="text-4xl font-bold text-white">
                {patient.name}
              </h1>
              <p className="text-gray-400 text-lg">
                Patient ID: #{id} • {patient.sex === 1 ? 'Male' : 'Female'} • Age {patient.age}
              </p>
            </div>
          </div>
        </div>

        {/* Patient Info Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl shadow-xl p-6 text-center">
            <div className="text-2xl font-bold text-blue-400 mb-1">{patient.age}</div>
            <div className="text-gray-300 text-sm">Age</div>
          </div>
          <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl shadow-xl p-6 text-center">
            <div className="text-2xl font-bold text-green-400 mb-1">{patient.bmi}</div>
            <div className="text-gray-300 text-sm">BMI</div>
          </div>
          <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl shadow-xl p-6 text-center">
            <div className="text-2xl font-bold text-purple-400 mb-1">
              {patient.sex === 1 ? 'Male' : 'Female'}
            </div>
            <div className="text-gray-300 text-sm">Gender</div>
          </div>
          <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl shadow-xl p-6 text-center">
            <div className="text-lg font-bold text-orange-400 mb-1">{patient.state}</div>
            <div className="text-gray-300 text-sm">State</div>
          </div>
        </div>

        {/* Tests Section */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-3xl font-bold text-white flex items-center">
              <FaXRay className="mr-3 text-blue-400" />
              X-Ray Examinations
            </h2>
            <div className="text-gray-400">
              {tests.length} {tests.length === 1 ? 'test' : 'tests'} on record
            </div>
          </div>

          {tests.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
              {[...tests].reverse().map((test, i) => (
                <Link 
                  key={i}
                  className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl shadow-xl p-6 hover:scale-105 transition-all duration-300 hover:shadow-2xl group cursor-pointer" 
                  to={`/patients/${id}/tests/${tests.length - 1 - i}/analyze`}
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-blue-600 rounded-lg flex items-center justify-center">
                      <FaXRay className="text-white text-lg" />
                    </div>
                    <div className="text-xs text-gray-400 flex items-center">
                      <FaCalendar className="mr-1" />
                      {new Date(test.date).toLocaleDateString()}
                    </div>
                  </div>
                  
                  <h3 className="text-xl font-semibold text-white mb-2 group-hover:text-blue-300 transition-colors">
                    X-Ray Imaging
                  </h3>
                  
                  <div className="mb-3">
                    <span className="inline-block px-3 py-1 bg-red-500/20 text-red-300 text-sm rounded-full font-medium">
                      {test.prediction_title}
                    </span>
                  </div>
                  
                  <p className="text-gray-400 text-sm italic">
                    Click to view detailed analysis
                  </p>
                </Link>
              ))}
            </div>
          ) : (
            <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl shadow-xl p-6 text-center py-12 mb-6">
              <FaXRay className="text-6xl text-gray-500 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-300 mb-2">No Tests Yet</h3>
              <p className="text-gray-500 mb-6">No X-ray examinations have been performed for this patient</p>
            </div>
          )}

          {/* Add Test Button */}
          <div className="flex justify-center">
            <Link 
              to={`/patients/${id}/tests/new`}
              className="bg-white/10 backdrop-blur-md rounded-xl shadow-xl hover:scale-105 transition-all duration-300 hover:shadow-2xl border-dashed border-2 border-gray-500 hover:border-blue-400 flex items-center justify-center py-8 px-12 group cursor-pointer"
            >
              <div className="text-center">
                <FaPlus className="text-3xl text-gray-500 group-hover:text-blue-400 mx-auto mb-3 transition-colors" />
                <div className="text-gray-400 group-hover:text-blue-300 font-medium transition-colors">
                  Add New X-Ray Test
                </div>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}