import React from 'react';
import CalendarioOtimizado from '../components/CalendarioOtimizado';

interface CalendarioPageProps {
  hemisphere?: 'norte' | 'sul';
}

const CalendarioPage: React.FC<CalendarioPageProps> = ({ hemisphere = 'sul' }) => {
  return <CalendarioOtimizado />;
};

export default CalendarioPage;

