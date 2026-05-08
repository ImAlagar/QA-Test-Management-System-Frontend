import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import {
  getBugs,
  createBug,
  updateBug,
  deleteBug,
} from "../api/bugApi";

const useBugs = () => {
  const queryClient = useQueryClient();

  const bugsQuery = useQuery({
    queryKey: ["bugs"],
    queryFn: getBugs,
  });

  const createMutation = useMutation({
    mutationFn: createBug,
    onSuccess: () => {
      queryClient.invalidateQueries(["bugs"]);
    },
  });

  const updateMutation = useMutation({
    mutationFn: updateBug,
    onSuccess: () => {
      queryClient.invalidateQueries(["bugs"]);
    },
  });

  const deleteMutation = useMutation({
    mutationFn: deleteBug,
    onSuccess: () => {
      queryClient.invalidateQueries(["bugs"]);
    },
  });

  return {
    ...bugsQuery,

    createBug: createMutation.mutateAsync,
    updateBug: updateMutation.mutateAsync,
    deleteBug: deleteMutation.mutateAsync,
  };
};

export default useBugs;