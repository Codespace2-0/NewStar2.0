import { useEffect, useState } from 'react';
import axios from 'axios';
import { FiPackage, FiUsers, FiArrowUpRight, FiArrowDownRight } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';

const DashboardSummary = () => {
  const [summary, setSummary] = useState({
    productsToday: 0,
    usersToday: 0,
    productsYesterday: 0,
    usersYesterday: 0,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const navigate = useNavigate();

  useEffect(() => {
    const fetchSummary = async () => {
      try {
        const { data } = await axios.get('http://localhost:5000/api/dashboard/summary');
        setSummary(data);
        setLoading(false);
      } catch (err) {
        console.error('Failed to fetch dashboard summary:', err);
        setError('Failed to load dashboard data.');
        setLoading(false);
      }
    };

    fetchSummary();
  }, []);

  const getPercentageChange = (today, yesterday) => {
    if (yesterday === 0) return today === 0 ? 0 : 100;
    return (((today - yesterday) / yesterday) * 100).toFixed(1);
  };

  const renderChange = (today, yesterday) => {
    const change = getPercentageChange(today, yesterday);
    const isUp = change >= 0;
    return (
      <span className={`flex items-center text-sm ${isUp ? 'text-green-600' : 'text-red-600'}`}>
        {isUp ? <FiArrowUpRight className="mr-1" /> : <FiArrowDownRight className="mr-1" />}
        {Math.abs(change)}%
      </span>
    );
  };

  if (loading) {
    return (
      <div className="p-6 text-center text-gray-600">
        Loading dashboard...
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-6 text-center text-red-500">
        {error}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6 bg-gray-100 rounded-xl shadow-md">
      {/* Products */}
      <div onClick={() => navigate('/list')} className="bg-white p-6 rounded-lg shadow-md flex items-center justify-between">
        
        <div>
          <h4 className="text-sm text-gray-500">Products Added Today</h4>
          <h2 className="text-3xl font-bold text-green-600">{summary.productsToday}</h2>
          <div className="mt-1">{renderChange(summary.productsToday, summary.productsYesterday)}</div>
        </div>
        <FiPackage className="text-4xl text-green-400" />
      </div>

      {/* Users */}
      <div onClick={() => navigate('/UserList')} className="bg-white p-6 rounded-lg shadow-md flex items-center justify-between">
        <div>
          <h4 className="text-sm text-gray-500">Users Registered Today</h4>
          <h2 className="text-3xl font-bold text-blue-600">{summary.usersToday}</h2>
          <div className="mt-1">{renderChange(summary.usersToday, summary.usersYesterday)}</div>
        </div>
        <FiUsers className="text-4xl text-blue-400" />
      </div>
    </div>
  );
};

export default DashboardSummary;
