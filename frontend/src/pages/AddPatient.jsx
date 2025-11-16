import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Select from 'react-select';
import { FaArrowLeft, FaUser, FaPlus } from 'react-icons/fa6';
import questionData from '../data/questions.json';

export default function AddPatient() {
  const [userInputs, setUserInputs] = useState({});
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  const handleChange = (i, value) => {
    const tempUserInputs = { ...userInputs };
    const question = questionData.general[i];
    
    // Clear error for this field
    const newErrors = { ...errors };
    delete newErrors[question.name];
    setErrors(newErrors);
    
    // handles patient information types
    if (question.type === 'number') {
      tempUserInputs[question.name] = parseInt(value.value || value);
    } else {
      tempUserInputs[question.name] = value.value || value;
    }

    setUserInputs(tempUserInputs);
  };

  const validateForm = () => {
    const newErrors = {};
    
    questionData.general.forEach(question => {
      if (!userInputs[question.name]) {
        newErrors[question.name] = 'This field is required';
      }
    });
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const addPatient = () => {
    if (!validateForm()) {
      return;
    }

    // storing patient information to localStorage
    const patientStorage = localStorage.getItem("patients");
    
    // initializes patient storage in localStorage if it does not exist already
    if (patientStorage) {
      const patientData = JSON.parse(patientStorage);
      patientData.push(userInputs);
      localStorage.setItem("patients", JSON.stringify(patientData));
    } else {
      localStorage.setItem("patients", JSON.stringify([userInputs]));
    }

    navigate("/"); // back to patient database
  };

  const customSelectStyles = {
    control: (provided) => ({
      ...provided,
      backgroundColor: 'rgba(255, 255, 255, 0.1)',
      borderColor: 'rgba(255, 255, 255, 0.2)',
      borderRadius: '0.5rem',
      padding: '0.25rem',
      boxShadow: 'none',
      '&:hover': {
        borderColor: 'rgba(59, 130, 246, 0.5)',
      },
    }),
    menu: (provided) => ({
      ...provided,
      backgroundColor: 'rgba(30, 41, 59, 0.95)',
      backdropFilter: 'blur(8px)',
      border: '1px solid rgba(255, 255, 255, 0.2)',
    }),
    option: (provided, state) => ({
      ...provided,
      backgroundColor: state.isFocused ? 'rgba(59, 130, 246, 0.2)' : 'transparent',
      color: '#f1f5f9',
      '&:hover': {
        backgroundColor: 'rgba(59, 130, 246, 0.3)',
      },
    }),
    singleValue: (provided) => ({
      ...provided,
      color: '#f1f5f9',
    }),
    placeholder: (provided) => ({
      ...provided,
      color: '#9ca3af',
    }),
  };

  return (
    <div className="min-h-screen p-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center mb-8">
          <button 
            onClick={() => navigate('/')}
            className="px-6 py-3 bg-gradient-to-r from-gray-600 to-gray-700 text-white font-semibold rounded-lg shadow-lg hover:from-gray-700 hover:to-gray-800 transform hover:scale-105 transition-all duration-200 mr-4 flex items-center"
          >
            <FaArrowLeft className="mr-2" />
            Back
          </button>
          <div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent">
              Add New Patient
            </h1>
            <p className="text-gray-400 mt-2">Enter patient information to create a new record</p>
          </div>
        </div>

        {/* Form Card */}
        <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl shadow-xl p-6 max-w-2xl mx-auto">
          <div className="flex items-center mb-6">
            <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center mr-4">
              <FaUser className="text-white text-lg" />
            </div>
            <h2 className="text-2xl font-semibold text-white">Patient Information</h2>
          </div>

          <div className="space-y-6">
            {questionData.general.map((q, i) => (
              <div key={i} className="space-y-2">
                <label className="block text-sm font-medium text-gray-300">
                  {q.question}
                  <span className="text-red-400 ml-1">*</span>
                </label>
                
                {q.type === "dropdown" ? (
                  <Select
                    options={q.options}
                    onChange={(selectedOption) => handleChange(i, selectedOption)}
                    styles={customSelectStyles}
                    placeholder={`Select ${q.question.toLowerCase().replace('what is the patient\'s ', '').replace('?', '')}`}
                    isSearchable={false}
                  />
                ) : (
                  <input 
                    type={q.type === 'input' ? 'text' : 'number'}
                    onChange={(e) => handleChange(i, e.target.value)} 
                    placeholder={`Enter ${q.question.toLowerCase().replace('what is the patient\'s ', '').replace('?', '')}`}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent backdrop-blur-sm"
                  />
                )}
                
                {errors[q.name] && (
                  <p className="text-red-400 text-sm">{errors[q.name]}</p>
                )}
              </div>
            ))}
          </div>

          {/* Form Actions */}
          <div className="flex justify-end space-x-4 mt-8 pt-6 border-t border-white/20">
            <button 
              onClick={() => navigate('/')}
              className="px-6 py-3 bg-gradient-to-r from-gray-600 to-gray-700 text-white font-semibold rounded-lg shadow-lg hover:from-gray-700 hover:to-gray-800 transform hover:scale-105 transition-all duration-200"
            >
              Cancel
            </button>
            <button 
              onClick={addPatient}
              className="px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold rounded-lg shadow-lg hover:from-blue-600 hover:to-purple-700 transform hover:scale-105 transition-all duration-200 flex items-center"
            >
              <FaPlus className="mr-2" />
              Add Patient
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}