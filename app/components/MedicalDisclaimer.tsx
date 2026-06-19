'use client';

import { useState } from 'react';
import { FiX, FiAlertTriangle } from 'react-icons/fi';

const MedicalDisclaimer = () => {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  return (
    <div className="medical-disclaimer">
      <div className="container-max flex items-start justify-between gap-4">
        <div className="flex items-start gap-3 flex-1">
          <FiAlertTriangle className="w-5 h-5 mt-0.5 text-yellow-700 flex-shrink-0" />
          <div>
            <strong className="block text-yellow-900">Medical Disclaimer</strong>
            <p className="text-sm text-yellow-800 mt-1">
              This website is for informational and educational purposes only and does not constitute medical advice, diagnosis, or treatment. Always consult a qualified healthcare professional before taking any medication.
            </p>
          </div>
        </div>
        <button
          onClick={() => setIsVisible(false)}
          className="text-yellow-700 hover:text-yellow-900 flex-shrink-0"
          aria-label="Close disclaimer"
        >
          <FiX className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};

export default MedicalDisclaimer;
