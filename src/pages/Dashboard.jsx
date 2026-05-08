import useDashboard from "../hooks/useDashboard";

const Dashboard = () => {
  const {
    stats,
    performance,
    activities,
    isLoading,
  } = useDashboard();

  if (isLoading) {
    return (
      <div className="p-10 text-center">
        Loading dashboard...
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-xl shadow">
          <h3 className="text-gray-500">Total Test Cases</h3>

          <p className="text-3xl font-bold mt-2">
            {stats?.overview?.totalTestCases}
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow">
          <h3 className="text-gray-500">Passed Tests</h3>

          <p className="text-3xl font-bold mt-2 text-green-600">
            {stats?.overview?.passedTests}
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow">
          <h3 className="text-gray-500">Open Bugs</h3>

          <p className="text-3xl font-bold mt-2 text-red-600">
            {stats?.overview?.openBugs}
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow">
          <h3 className="text-gray-500">Pass Rate</h3>

          <p className="text-3xl font-bold mt-2 text-blue-600">
            {stats?.overview?.passRate}%
          </p>
        </div>
      </div>

      {/* Performance */}
      <div className="bg-white p-6 rounded-xl shadow">
        <h2 className="text-xl font-bold mb-4">
          Performance Metrics
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div>
            <p className="text-gray-500">
              Avg Resolution Time
            </p>

            <p className="font-bold text-lg">
              {performance?.avgResolutionTimeDays} Days
            </p>
          </div>

          <div>
            <p className="text-gray-500">
              Execution Rate
            </p>

            <p className="font-bold text-lg">
              {performance?.executionRate}%
            </p>
          </div>

          <div>
            <p className="text-gray-500">
              Resolved Bugs
            </p>

            <p className="font-bold text-lg">
              {performance?.totalResolvedBugs}
            </p>
          </div>

          <div>
            <p className="text-gray-500">
              Executed Tests
            </p>

            <p className="font-bold text-lg">
              {performance?.totalExecutedTests}
            </p>
          </div>
        </div>
      </div>

      {/* Recent Activities */}
      <div className="bg-white p-6 rounded-xl shadow">
        <h2 className="text-xl font-bold mb-4">
          Recent Activities
        </h2>

        <div className="space-y-4">
          {activities.map((activity) => (
            <div
              key={activity.id}
              className="border rounded-lg p-4"
            >
              <div className="flex justify-between">
                <div>
                  <p className="font-semibold">
                    {activity.action}
                  </p>

                  <p className="text-sm text-gray-500">
                    {activity.user?.name}
                  </p>
                </div>

                <span className="text-xs text-gray-400">
                  {new Date(
                    activity.createdAt
                  ).toLocaleString()}
                </span>
              </div>

              <div className="mt-2 text-sm">
                {activity.details?.title}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;