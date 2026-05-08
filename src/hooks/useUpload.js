import { useMutation, useQuery } from "@tanstack/react-query";

import {
  uploadTestCaseScreenshot,
  uploadMultipleTestCaseScreenshots,
  getTestCaseScreenshots,
  uploadBugScreenshot,
  uploadMultipleBugScreenshots,
  getBugScreenshots,
} from "../api/uploadApi";

// ================= TESTCASE =================

export const useUploadTestCaseScreenshot = () => {
  return useMutation({
    mutationFn: uploadTestCaseScreenshot,
  });
};

export const useUploadMultipleTestCaseScreenshots =
  () => {
    return useMutation({
      mutationFn: uploadMultipleTestCaseScreenshots,
    });
  };

export const useTestCaseScreenshots = (
  testCaseId
) => {
  return useQuery({
    queryKey: ["testcase-screenshots", testCaseId],
    queryFn: () =>
      getTestCaseScreenshots(testCaseId),
    enabled: !!testCaseId,
  });
};

// ================= BUG =================

export const useUploadBugScreenshot = () => {
  return useMutation({
    mutationFn: uploadBugScreenshot,
  });
};

export const useUploadMultipleBugScreenshots =
  () => {
    return useMutation({
      mutationFn: uploadMultipleBugScreenshots,
    });
  };

export const useBugScreenshots = (bugId) => {
  return useQuery({
    queryKey: ["bug-screenshots", bugId],
    queryFn: () => getBugScreenshots(bugId),
    enabled: !!bugId,
  });
};