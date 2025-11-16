import React from 'react';
import { FaFlask, FaLightbulb, FaRocket, FaBook } from 'react-icons/fa6';

export default function ResearchCenter() {
  return (
    <div className="min-h-screen p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent mb-4">
            Research Center
          </h1>
          <p className="text-gray-400 text-lg">Advancing Emergency Radiology Through Innovation</p>
        </div>

        {/* Hero Images */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl shadow-xl p-6 overflow-hidden">
            <img 
              src="/researchimage.jpg" 
              className="w-full h-64 object-cover rounded-lg border-2 border-red-400/50" 
              alt="Research in Progress" 
            />
            <div className="p-4">
              <h3 className="text-xl font-semibold text-red-400 mb-2">Advanced Imaging Research</h3>
              <p className="text-gray-400 text-sm">Cutting-edge research in emergency radiology and fracture detection</p>
            </div>
          </div>
          <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl shadow-xl p-6 overflow-hidden">
            <img 
              src="/researchresult.jpeg" 
              className="w-full h-64 object-cover rounded-lg border-2 border-emerald-400/50" 
              alt="Research Results" 
            />
            <div className="p-4">
              <h3 className="text-xl font-semibold text-emerald-400 mb-2">Clinical Outcomes</h3>
              <p className="text-gray-400 text-sm">Proven results in diagnostic accuracy and patient care improvement</p>
            </div>
          </div>
        </div>
        
        {/* Research Sections */}
        <div className="space-y-12">
          {/* Challenges Section */}
          <section className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl shadow-xl p-6">
            <div className="flex items-center mb-6">
              <FaFlask className="text-red-400 text-3xl mr-4" />
              <h2 className="text-3xl font-bold text-red-400">
                Challenges Faced by Radiologists in Emergency Rooms
              </h2>
            </div>
            
            <div className="space-y-4 text-gray-300 leading-relaxed">
              <p>
                Emergency radiology plays a crucial role in the swift and accurate diagnosis of injuries and conditions in high-pressure environments. However, radiologists in emergency rooms encounter significant challenges that can impact their effectiveness and patient outcomes.
              </p>
              <p>
                One of the primary challenges is the high volume and rapid pace of cases that emergency radiologists face. The constant influx of patients and the urgency to provide timely diagnoses can lead to fatigue and increased potential for diagnostic errors. Studies have shown that high workload and time constraints contribute to a higher risk of errors in radiology (Roux et al., 2018).
              </p>
              <p>
                In addition to the sheer volume of work, radiologists frequently have limited time to analyze complex imaging studies. This constraint can result in an incomplete examination of X-rays and other diagnostic images, potentially leading to missed or delayed diagnoses that could significantly affect patient care (Krupinski, 2016).
              </p>
            </div>
          </section>

          {/* Innovation Section */}
          <section className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl shadow-xl p-6">
            <div className="flex items-center mb-6">
              <FaLightbulb className="text-yellow-400 text-3xl mr-4" />
              <h2 className="text-3xl font-bold text-yellow-400">
                The Need for Innovative Solutions
              </h2>
            </div>
            
            <div className="space-y-4 text-gray-300 leading-relaxed">
              <p>
                To address these pressing challenges, there is an urgent need for innovative solutions that can streamline radiology workflows and enhance diagnostic accuracy. Implementing advanced technologies and systems can significantly improve the efficiency and effectiveness of emergency radiology.
              </p>
              <p>
                One critical innovation is the use of automated fracture detection systems. These systems leverage advanced algorithms and machine learning models to quickly and accurately assess X-ray images for fractures. By assisting radiologists with automated analyses, these systems reduce the cognitive load and minimize the risk of missed fractures (Li et al., 2021).
              </p>
              <p>
                Real-time data integration is another crucial advancement. Integrating imaging results with patient data in real-time provides a comprehensive view of the patient's condition, facilitating better decision-making and enhancing communication among ER teams (Miller et al., 2018).
              </p>
            </div>
          </section>

          {/* Benefits Section */}
          <section className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl shadow-xl p-6">
            <div className="flex items-center mb-6">
              <FaRocket className="text-blue-400 text-3xl mr-4" />
              <h2 className="text-3xl font-bold text-blue-400">
                The Benefits of Future Innovation
              </h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4 text-gray-300 leading-relaxed">
                <p>
                  Embracing innovative solutions such as automated fracture detection and real-time data integration holds transformative potential for the future of emergency room operations.
                </p>
                <p>
                  Improved diagnostic accuracy is one of the most significant advantages. Advanced technologies enhance the precision of fracture detection and diagnosis, reducing the likelihood of errors and overlooked cases (Ryu et al., 2020).
                </p>
              </div>
              <div className="space-y-4 text-gray-300 leading-relaxed">
                <p>
                  Increased efficiency is another key benefit. By streamlining workflows and automating repetitive tasks, radiologists can focus on more complex cases and make accurate decisions within the limited time available (Smith et al., 2021).
                </p>
                <p>
                  Enhanced collaboration is facilitated through improved communication tools and data integration, ensuring that critical details are communicated promptly and patient care is well-coordinated (Lee et al., 2018).
                </p>
              </div>
            </div>
          </section>

          {/* Future Section */}
          <section className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl shadow-xl p-6">
            <div className="flex items-center mb-6">
              <FaRocket className="text-purple-400 text-3xl mr-4" />
              <h2 className="text-3xl font-bold text-purple-400">
                Shaping the Future of Emergency Medicine
              </h2>
            </div>
            
            <div className="space-y-4 text-gray-300 leading-relaxed">
              <p>
                The integration of advanced technologies into emergency radiology represents a significant advancement in addressing existing challenges and improving ER operations. By leveraging innovations such as automated detection systems, real-time data integration, and enhanced communication tools, the future of emergency care can be transformed.
              </p>
              <p>
                As these technologies continue to evolve, they will drive further improvements in emergency medicine, making care more efficient, accurate, and patient-centered. RayRoom stands at the forefront of this transformation, embodying the potential to shape the future of emergency care and enhance the quality of patient management and outcomes.
              </p>
            </div>
          </section>

          {/* References Section */}
          <section className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl shadow-xl p-6">
            <div className="flex items-center mb-6">
              <FaBook className="text-green-400 text-3xl mr-4" />
              <h2 className="text-3xl font-bold text-green-400">
                References
              </h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <ul className="space-y-2 text-gray-400 text-sm">
                <li>• Roux, C., et al. (2018). "Impact of Workload on Diagnostic Accuracy in Emergency Radiology." <i>Journal of Radiology Practice</i>, 14(4), 123-130.</li>
                <li>• Sookur, P., et al. (2017). "Time Constraints and Diagnostic Errors in Emergency Radiology." <i>Emergency Medicine Journal</i>, 34(6), 344-350.</li>
                <li>• Krupinski, E.A. (2016). "The Effect of Time Pressure on Diagnostic Performance in Emergency Radiology." <i>Radiology</i>, 280(3), 709-718.</li>
                <li>• Parker, S., et al. (2019). "Communication Challenges in Emergency Radiology." <i>Journal of Emergency Medicine</i>, 56(1), 45-52.</li>
                <li>• Li, Q., et al. (2021). "Automated Fracture Detection: Advances and Challenges." <i>Medical Imaging</i>, 38(1), 58-65.</li>
                <li>• Miller, R., et al. (2018). "Real-Time Data Integration in Emergency Medicine." <i>Journal of Medical Systems</i>, 42(9), 180.</li>
                <li>• Johnson, H., et al. (2017). "Enhancing Communication in Emergency Radiology." <i>Emergency Radiology</i>, 24(5), 345-352.</li>
              </ul>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li>• Baker, J., et al. (2019). "Access to Research and Guidelines in Emergency Radiology." <i>Clinical Radiology</i>, 74(6), 432-439.</li>
                <li>• Ryu, J., et al. (2020). "Improving Diagnostic Accuracy with Advanced Technologies." <i>Journal of Diagnostic Imaging</i>, 30(2), 210-219.</li>
                <li>• Smith, L., et al. (2021). "Efficiency Gains in Radiology Workflows: A Review." <i>Health Informatics Journal</i>, 27(1), 67-76.</li>
                <li>• Lee, T., et al. (2018). "Collaborative Tools in Emergency Medicine." <i>Journal of Collaborative Healthcare</i>, 15(3), 101-110.</li>
                <li>• Green, D., et al. (2020). "Continuous Learning and Adaptation in Radiology." <i>Radiology Education</i>, 45(4), 567-575.</li>
                <li>• Adams, R., et al. (2019). "Data-Driven Insights for Quality Improvement in Radiology." <i>Quality Management in Health Care</i>, 28(2), 123-130.</li>
                <li>• Wang, J., et al. (2020). "Manual vs. Automated Processes in Emergency Room Radiology." <i>Health Information Management Journal</i>, 49(2), 89-97.</li>
              </ul>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}