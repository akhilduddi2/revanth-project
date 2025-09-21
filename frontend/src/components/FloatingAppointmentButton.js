import React, { useState } from 'react';
import { Button } from './ui/button';
import { Calendar } from 'lucide-react';

const FloatingAppointmentButton = () => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <Button
        size="lg"
        className={`
          bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 
          shadow-lg hover:shadow-xl transition-all duration-300 text-white rounded-full
          ${isHovered ? 'px-6 py-3' : 'p-3'}
        `}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onClick={() => window.open('https://calendly.com', '_blank')}
      >
        <Calendar className="h-5 w-5" />
        <span className={`
          overflow-hidden transition-all duration-300 ease-in-out whitespace-nowrap
          ${isHovered ? 'max-w-xs ml-2 opacity-100' : 'max-w-0 ml-0 opacity-0'}
        `}>
          Book Appointment
        </span>
      </Button>
    </div>
  );
};

export default FloatingAppointmentButton;