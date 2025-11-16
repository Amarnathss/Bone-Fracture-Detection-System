import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { FaArrowLeft, FaCalendar, FaChartLine, FaTriangleExclamation, FaCircleCheck, FaImage, FaRobot } from 'react-icons/fa6';

export default function TestAnalysis() {
  const { id, testId } = useParams();
  const navigate = useNavigate();
  const [test, setTest] = useState(null);
  const [patient, setPatient] = useState(null);

  useEffect(() => {
    // Load patient data
    const patientStorage = localStorage.getItem("patients");
    if (patientStorage) {
      const patientData = JSON.parse(patientStorage);
      setPatient(patientData[id]);
    }

    // Load test data
    const testData = localStorage.getItem(`patient-${id}`);
    if (testData) {
      const tests = JSON.parse(testData);
      setTest(tests[testId]);
    }
  }, [id, testId]);

  if (!test || !patient) {
    return (
      <div className="flex justify-center items-center min-h-50vh">
        <div className="text-center animate-pulse">
          <div className="text-4xl text-blue-400 mb-4">🔍</div>
          <div className="text-2xl text-slate-300">Loading Analysis...</div>
          <div className="text-slate-400 mt-2">Please wait while we retrieve your results</div>
        </div>
      </div>
    );
  }

  const hasDetections = test.results?.scores && test.results.scores.length > 0;
  const analysisDate = new Date(test.date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });

  return (
    <main className="min-h-screen p-6 animate-fade-in">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="mb-8">
          <button
            onClick={() => navigate(`/patients/${id}`)}
            className="btn-secondary mb-6 animate-scale-in"
          >
            <FaArrowLeft className="mr-2" />
            Back to {patient.name}
          </button>

          {/* Page Title with Status */}
          <div className="text-center mb-8">
            <div className="flex justify-center items-center mb-4">
              <FaRobot className="text-5xl text-blue-400 mr-4" />
              <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent">
                AI Analysis Results
              </h1>
            </div>
            <p className="text-gray-400 text-lg">Advanced fracture detection powered by artificial intelligence</p>
            
            {/* Status Badge */}
            <div className="flex justify-center mt-6">
              {hasDetections ? (
                <div className="status-negative px-6 py-2 rounded-full flex items-center glow-red">
                  <FaTriangleExclamation className="mr-2" />
                  Fractures Detected
                </div>
              ) : (
                <div className="status-positive px-6 py-2 rounded-full flex items-center glow-green">
                  <FaCircleCheck className="mr-2" />
                  No Fractures Detected
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* AI-Analyzed X-Ray Image */}
          <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl shadow-xl p-6 animate-scale-in glow-blue">
            <div className="flex items-center mb-6">
              <FaRobot className="text-purple-400 text-2xl mr-3" />
              <h3 className="text-2xl font-semibold text-slate-200">AI-Analyzed X-Ray</h3>
              <div className="ml-auto bg-purple-500/20 px-3 py-1 rounded-full text-purple-300 text-sm">
                AI Enhanced
              </div>
            </div>
            {test.results?.img ? (
              <div className="bg-black/20 rounded-lg p-4">
                <img
                  src={`data:image/png;base64,${test.results.img}`}
                  alt="AI-Analyzed X-ray with fracture detection"
                  className="w-full max-h-96 object-contain rounded-md mx-auto"
                />
              </div>
            ) : test.image ? (
              <div className="bg-black/20 rounded-lg p-4">
                <img
                  src={test.image}
                  alt="X-ray image"
                  className="w-full max-h-96 object-contain rounded-md mx-auto"
                />
                <div className="text-center mt-4 text-slate-400">
                  <p>AI analysis in progress...</p>
                </div>
              </div>
            ) : (
              <div className="bg-black/20 rounded-lg p-4 flex items-center justify-center h-96">
                <div className="text-center text-slate-400">
                  <FaImage className="text-4xl mx-auto mb-2" />
                  <p>No image available</p>
                </div>
              </div>
            )}
          </div>

          {/* Analysis Results Panel */}
          <div className="space-y-6">
            {/* Analysis Info Card */}
            <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl shadow-xl p-6 animate-scale-in">
              <div className="flex items-center mb-6">
                <FaCalendar className="text-green-400 text-2xl mr-3" />
                <h3 className="text-2xl font-semibold text-slate-200">Analysis Details</h3>
              </div>
              
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
                  <span className="text-slate-300 font-medium">Analysis Date:</span>
                  <span className="text-white">{analysisDate}</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
                  <span className="text-slate-300 font-medium">Patient:</span>
                  <span className="text-white font-semibold">{patient.name}</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
                  <span className="text-slate-300 font-medium">Status:</span>
                  <span className={hasDetections ? "text-red-400 font-semibold" : "text-green-400 font-semibold"}>
                    {hasDetections ? "Requires Attention" : "Clear"}
                  </span>
                </div>
              </div>
            </div>

            {/* Detection Results Card */}
            <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl shadow-xl p-6 animate-scale-in">
              <div className="flex items-center mb-6">
                <FaChartLine className="text-orange-400 text-2xl mr-3" />
                <h3 className="text-2xl font-semibold text-slate-200">Detection Results</h3>
              </div>

              {hasDetections ? (
                <div className="space-y-6">
                  {/* Fracture Types */}
                  {test.results?.classes && test.results.classes.length > 0 && (
                    <div>
                      <h4 className="text-lg font-medium text-slate-300 mb-3 flex items-center">
                        <FaTriangleExclamation className="mr-2 text-red-400" />
                        Detected Fractures
                      </h4>
                      <div className="space-y-2">
                        {test.results.classes.map((classId, i) => {
                          const fractureTypes = [
                            '', 'Elbow Fracture', 'Finger Fracture', 'Forearm Fracture', 
                            'Humerus Fracture', 'Humerus Injury', 'Shoulder Fracture', 'Wrist Fracture'
                          ];
                          return (
                            <div key={i} className="bg-red-500/10 border border-red-500/30 rounded-lg p-3 flex items-center">
                              <FaTriangleExclamation className="text-red-400 mr-3" />
                              <span className="text-red-300 font-medium">
                                {fractureTypes[classId] || `Unknown Fracture Type (${classId})`}
                              </span>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* Confidence Scores */}
                  <div>
                    <h4 className="text-lg font-medium text-slate-300 mb-3 flex items-center">
                      <FaChartLine className="mr-2 text-blue-400" />
                      Confidence Scores
                    </h4>
                    <div className="space-y-3">
                      {test.results.scores.map((score, i) => (
                        <div key={i} className="bg-white/5 rounded-lg p-3">
                          <div className="flex justify-between items-center mb-2">
                            <span className="text-slate-300">Detection {i + 1}</span>
                            <span className="text-green-400 font-bold text-lg">{(score * 100).toFixed(1)}%</span>
                          </div>
                          <div className="w-full bg-gray-700 rounded-full h-2">
                            <div 
                              className="bg-gradient-to-r from-green-400 to-blue-500 h-2 rounded-full transition-all duration-1000"
                              style={{ width: `${score * 100}%` }}
                            ></div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="text-center py-8">
                  <FaCircleCheck className="text-6xl text-green-400 mx-auto mb-4" />
                  <h4 className="text-2xl font-semibold text-green-400 mb-2">All Clear!</h4>
                  <p className="text-slate-300">No fractures were detected in this X-ray image.</p>
                  <div className="mt-4 bg-green-500/10 border border-green-500/30 rounded-lg p-4">
                    <p className="text-green-300 text-sm">
                      Our AI analysis shows no signs of bone fractures. However, please consult with a medical professional for a comprehensive evaluation.
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Medical Disclaimer */}
        <div className="mt-8 bg-yellow-500/10 border border-yellow-500/30 rounded-xl p-6 animate-fade-in">
          <div className="flex items-start">
            <FaTriangleExclamation className="text-yellow-400 text-xl mr-3 mt-1" />
            <div>
              <h4 className="text-lg font-semibold text-yellow-400 mb-2">Medical Disclaimer</h4>
              <p className="text-yellow-200 text-sm leading-relaxed">
                This AI analysis is for screening purposes only and should not replace professional medical diagnosis. 
                Please consult with a qualified healthcare professional for proper medical evaluation and treatment recommendations.
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}