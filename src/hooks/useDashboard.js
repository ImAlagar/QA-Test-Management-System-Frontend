import { useState, useEffect } from 'react';
import { dashboardApi } from '../api/dashboardApi';
import toast from 'react-hot-toast';

export const useDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activities, setActivities] = useState([]);

  const fetchStats = async () => {
    try {
      const response = await dashboardApi.getStats();
      setStats(response.data.data);
    } catch (error) {
      toast.error('Failed to load dashboard data');
    } finally {
      setLoading(false);
    }
  };

  const fetchActivities = async (limit = 20) => {
    try {
      const response = await dashboardApi.getActivities({ limit });
      setActivities(response.data.data);
    } catch (error) {
      console.error('Failed to fetch activities:', error);
    }
  };

  useEffect(() => {
    fetchStats();
    fetchActivities();
  }, []);

  return { stats, loading, activities, refetch: fetchStats };
};