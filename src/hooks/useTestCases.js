import { useState, useEffect } from 'react';
import { testCaseApi } from '../api/testCaseApi';
import toast from 'react-hot-toast';

export const useTestCases = (filters = {}) => {
  const [testCases, setTestCases] = useState([]);
  const [loading, setLoading] = useState(true);
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 10,
    total: 0,
    totalPages: 0,
  });

  const fetchTestCases = async (params = {}) => {
    setLoading(true);
    try {
      const response = await testCaseApi.getAll({ ...filters, ...params });
      setTestCases(response.data.data);
      setPagination(response.data.pagination);
    } catch (error) {
      toast.error('Failed to fetch test cases');
    } finally {
      setLoading(false);
    }
  };

  const createTestCase = async (data) => {
    try {
      await testCaseApi.create(data);
      toast.success('Test case created successfully');
      await fetchTestCases();
      return true;
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to create test case');
      return false;
    }
  };

  const updateTestCase = async (id, data) => {
    try {
      await testCaseApi.update(id, data);
      toast.success('Test case updated successfully');
      await fetchTestCases();
      return true;
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to update test case');
      return false;
    }
  };

  const deleteTestCase = async (id) => {
    try {
      await testCaseApi.delete(id);
      toast.success('Test case deleted successfully');
      await fetchTestCases();
      return true;
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to delete test case');
      return false;
    }
  };

  useEffect(() => {
    fetchTestCases();
  }, [filters]);

  return {
    testCases,
    loading,
    pagination,
    createTestCase,
    updateTestCase,
    deleteTestCase,
    fetchTestCases,
  };
};