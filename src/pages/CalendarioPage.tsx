import React from 'react';
import CalendarioEstavel from '../components/CalendarioEstavel';

interface CalendarioPageProps {
  hemisphere?: 'norte' | 'sul';
}

const CalendarioPage: React.FC<CalendarioPageProps> = ({ hemisphere = 'sul' }) => {
  return <CalendarioEstavel />;
};

export default CalendarioPage;
