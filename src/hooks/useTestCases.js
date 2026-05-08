import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import {
  getTestCases,
  getTestCaseById,
  createTestCase,
  updateTestCase,
  deleteTestCase,
  executeTestCase,
  getTestCaseStats,
} from "../api/testCaseApi";

const useTestCases = (params = {}) => {
  const queryClient = useQueryClient();

  // GET ALL
  const testCasesQuery = useQuery({
    queryKey: ["testcases", params],
    queryFn: () => getTestCases(params),
  });

  // CREATE
  const createMutation = useMutation({
    mutationFn: createTestCase,
    onSuccess: () => {
      queryClient.invalidateQueries(["testcases"]);
    },
  });

  // UPDATE
  const updateMutation = useMutation({
    mutationFn: updateTestCase,
    onSuccess: () => {
      queryClient.invalidateQueries(["testcases"]);
    },
  });

  // DELETE
  const deleteMutation = useMutation({
    mutationFn: deleteTestCase,
    onSuccess: () => {
      queryClient.invalidateQueries(["testcases"]);
    },
  });

  // EXECUTE
  const executeMutation = useMutation({
    mutationFn: executeTestCase,
    onSuccess: () => {
      queryClient.invalidateQueries(["testcases"]);
    },
  });

  return {
    ...testCasesQuery,

    createTestCase: createMutation.mutateAsync,
    updateTestCase: updateMutation.mutateAsync,
    deleteTestCase: deleteMutation.mutateAsync,
    executeTestCase: executeMutation.mutateAsync,
  };
};

export default useTestCases;

export const useSingleTestCase = (id) => {
  return useQuery({
    queryKey: ["testcase", id],
    queryFn: () => getTestCaseById(id),
    enabled: !!id,
  });
};

export const useTestCaseStats = () => {
  return useQuery({
    queryKey: ["testcase-stats"],
    queryFn: getTestCaseStats,
  });
};