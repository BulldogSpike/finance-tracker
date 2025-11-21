import React from 'react';
import SummaryCards from '../components/SummaryCards';
import StatsChart from '../components/StatsChart';

const StatsPage: React.FC = () => {
  return (
    <div className="space-y-4">
      <h2 className="text-lg font-semibold mb-2">Статистика</h2>
      <SummaryCards />
      <StatsChart />
    </div>
  );
};

export default StatsPage;
