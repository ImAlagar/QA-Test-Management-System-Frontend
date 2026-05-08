import { useQuery } from "@tanstack/react-query";

import {
  getDashboardStats,
  getDashboardPerformance,
  getActivities,
} from "../api/dashboardApi";

const useDashboard = () => {
  const statsQuery = useQuery({
    queryKey: ["dashboard-stats"],
    queryFn: getDashboardStats,
  });

  const performanceQuery = useQuery({
    queryKey: ["dashboard-performance"],
    queryFn: getDashboardPerformance,
  });

  const activitiesQuery = useQuery({
    queryKey: ["dashboard-activities"],
    queryFn: () =>
      getActivities({
        limit: 20,
        entityType: "testcase",
      }),
  });

  return {
    stats: statsQuery.data?.data,
    performance: performanceQuery.data?.data,
    activities: activitiesQuery.data?.data || [],

    isLoading:
      statsQuery.isLoading ||
      performanceQuery.isLoading ||
      activitiesQuery.isLoading,

    error:
      statsQuery.error ||
      performanceQuery.error ||
      activitiesQuery.error,
  };
};

export default useDashboard;