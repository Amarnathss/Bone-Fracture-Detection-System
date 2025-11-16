import React, { useState } from 'react';
import { FaCircleQuestion, FaTriangleExclamation, FaCircleInfo, FaHeadset, FaPhone, FaEnvelope, FaChevronDown, FaChevronRight } from 'react-icons/fa6';

export default function Help() {
  const [expandedFaq, setExpandedFaq] = useState(null);

  const faqs = [
    {
      question: "How do I add a new patient?",
      answer: "To add a new patient, click on the 'Add Patient' button in the navigation bar or on the home page. Fill out the required fields including patient name, age, contact information, and medical details. Make sure to upload the X-ray image for fracture analysis."
    },
    {
      question: "How does the fracture detection work?",
      answer: "Our AI-powered system uses advanced machine learning algorithms to analyze X-ray images and detect potential fractures. Simply upload an X-ray image, and the system will process it and provide detailed analysis results including fracture detection, confidence scores, and recommendations."
    },
    {
      question: "Can I edit patient information after adding them?",
      answer: "Yes, you can edit patient information by navigating to the patient's detail page and clicking the 'Edit' button. You can update contact details, medical history, and add new test results or notes."
    },
    {
      question: "What image formats are supported for X-rays?",
      answer: "The system supports common image formats including JPEG, PNG, and DICOM files. For best results, ensure images are high-quality and properly oriented."
    },
    {
      question: "How accurate is the fracture detection?",
      answer: "Our AI model has been trained on thousands of X-ray images and achieves high accuracy rates. However, the system is designed to assist medical professionals, not replace their expertise. Always consult with a qualified radiologist for final diagnosis."
    },
    {
      question: "Is patient data secure?",
      answer: "Yes, we take data security seriously. All patient information is encrypted and stored securely. We comply with healthcare data protection regulations and maintain strict privacy standards."
    }
  ];

  const toggleFaq = (index) => {
    setExpandedFaq(expandedFaq === index ? null : index);
  };

  return (
    <div className="min-h-screen p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent mb-4">
            Help & Support
          </h1>
          <p className="text-gray-400 text-lg">Find answers to common questions and get the help you need</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* FAQ Section */}
          <div className="lg:col-span-2">
            <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl shadow-xl p-6 mb-8">
              <div className="flex items-center mb-6">
                <FaCircleQuestion className="text-blue-400 text-3xl mr-4" />
                <h2 className="text-3xl font-bold text-blue-400">Frequently Asked Questions</h2>
              </div>
              
              <div className="space-y-4">
                {faqs.map((faq, index) => (
                  <div key={index} className="border border-gray-700/50 rounded-lg overflow-hidden bg-gray-800/50">
                    <button
                      onClick={() => toggleFaq(index)}
                      className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-gray-700/50 transition-colors"
                    >
                      <span className="font-semibold text-gray-200">{faq.question}</span>
                      {expandedFaq === index ? (
                        <FaChevronDown className="text-blue-400" />
                      ) : (
                        <FaChevronRight className="text-gray-400" />
                      )}
                    </button>
                    {expandedFaq === index && (
                      <div className="px-6 py-4 border-t border-gray-700/50 bg-gray-900/50">
                        <p className="text-gray-300 leading-relaxed">{faq.answer}</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Start Guide */}
            <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl shadow-xl p-6">
              <div className="flex items-center mb-6">
                <FaCircleInfo className="text-emerald-400 text-3xl mr-4" />
                <h2 className="text-3xl font-bold text-emerald-400">Quick Start Guide</h2>
              </div>
              
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold">
                    1
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-200 mb-2">Add a New Patient</h3>
                    <p className="text-gray-400">Start by clicking "Add Patient" and filling out the patient information form with basic details and medical history.</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center text-white font-bold">
                    2
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-200 mb-2">Upload X-ray Images</h3>
                    <p className="text-gray-400">Upload clear, high-quality X-ray images for AI-powered fracture detection and analysis.</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-8 h-8 bg-emerald-500 rounded-full flex items-center justify-center text-white font-bold">
                    3
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-200 mb-2">Review Results</h3>
                    <p className="text-gray-400">View the AI analysis results, including fracture detection confidence scores and detailed reports.</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-8 h-8 bg-red-500 rounded-full flex items-center justify-center text-white font-bold">
                    4
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-200 mb-2">Manage Patient Records</h3>
                    <p className="text-gray-400">Keep track of patient history, add notes, and manage follow-up appointments through the patient dashboard.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Contact & Support */}
          <div className="space-y-8">
            {/* Contact Information */}
            <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl shadow-xl p-6">
              <div className="flex items-center mb-6">
                <FaHeadset className="text-yellow-400 text-3xl mr-4" />
                <h2 className="text-2xl font-bold text-yellow-400">Contact Support</h2>
              </div>
              
              <div className="space-y-6">
                <div className="flex items-center space-x-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-blue-500/20 rounded-lg flex items-center justify-center">
                    <FaPhone className="text-blue-400 text-xl" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-200">Phone Support</h3>
                    <p className="text-gray-400">+1 (555) 123-4567</p>
                    <p className="text-sm text-gray-500">Mon-Fri, 9AM-6PM EST</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-emerald-500/20 rounded-lg flex items-center justify-center">
                    <FaEnvelope className="text-emerald-400 text-xl" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-200">Email Support</h3>
                    <p className="text-gray-400">support@rayroom.com</p>
                    <p className="text-sm text-gray-500">Response within 24 hours</p>
                  </div>
                </div>
              </div>
            </div>

            {/* System Status */}
            <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl shadow-xl p-6">
              <div className="flex items-center mb-6">
                <FaTriangleExclamation className="text-orange-400 text-3xl mr-4" />
                <h2 className="text-2xl font-bold text-orange-400">System Status</h2>
              </div>
              
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-gray-300">AI Detection Service</span>
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                    <span className="text-green-400 text-sm">Operational</span>
                  </div>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-gray-300">Database</span>
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                    <span className="text-green-400 text-sm">Operational</span>
                  </div>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-gray-300">Image Processing</span>
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                    <span className="text-green-400 text-sm">Operational</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Version Information */}
            <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl shadow-xl p-6">
              <h3 className="text-xl font-bold text-gray-200 mb-4">Version Information</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-400">Application Version:</span>
                  <span className="text-gray-300">v2.1.0</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">AI Model Version:</span>
                  <span className="text-gray-300">v1.5.2</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Last Updated:</span>
                  <span className="text-gray-300">Dec 2024</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}