/* eslint-disable react/prop-types */
import { useEffect, useState } from "react";
import useTestCases from "../hooks/useTestCases";
import uploadService from "../services/uploadService";

const initialForm = {
  title: "",
  description: "",
  steps: "",
  expectedResult: "",
  severity: "medium",
  priority: "medium",
  environment: "staging",
  status: "pending",
};

const TestCases = () => {
  const [form, setForm] = useState(initialForm);
  const [editingId, setEditingId] = useState(null);

  const [selectedFiles, setSelectedFiles] = useState([]);
  const [previewImages, setPreviewImages] = useState([]);
  const [uploadedImages, setUploadedImages] = useState([]);

  const {
    data,
    isLoading,
    createTestCase,
    updateTestCase,
    deleteTestCase,
  } = useTestCases();

  const testcases = data?.data || [];

  useEffect(() => {
    return () => {
      previewImages.forEach((url) => URL.revokeObjectURL(url));
    };
  }, [previewImages]);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleFileChange = (e) => {
    const files = Array.from(e.target.files);

    setSelectedFiles(files);

    const previews = files.map((file) =>
      URL.createObjectURL(file)
    );

    setPreviewImages(previews);
  };

  const uploadScreenshots = async (testCaseId) => {
    if (!selectedFiles.length) return [];

    const formData = new FormData();

    selectedFiles.forEach((file) => {
      formData.append("screenshots", file);
    });

    formData.append("testCaseId", testCaseId);

    const response =
      await uploadService.uploadMultipleTestCaseScreenshots(
        formData
      );

    return response?.data?.data || [];
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editingId) {
        await updateTestCase({
          id: editingId,
          data: form,
        });

        if (selectedFiles.length > 0) {
          await uploadScreenshots(editingId);
        }

        setEditingId(null);
      } else {
        const response = await createTestCase(form);

        const testCaseId = response?.data?.data?.id;

        if (testCaseId && selectedFiles.length > 0) {
          await uploadScreenshots(testCaseId);
        }
      }

      setForm(initialForm);

      setSelectedFiles([]);
      setPreviewImages([]);
      setUploadedImages([]);
    } catch (error) {
      console.log(error);
    }
  };

  const handleEdit = async (item) => {
    setEditingId(item.id);

    setForm({
      title: item.title,
      description: item.description,
      steps: item.steps,
      expectedResult: item.expectedResult,
      severity: item.severity,
      priority: item.priority,
      environment: item.environment,
      status: item.status,
    });

    try {
      const response =
        await uploadService.getTestCaseScreenshots(item.id);

      setUploadedImages(response?.data?.data || []);
    } catch (error) {
      console.log(error);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Delete testcase?")) {
      await deleteTestCase(id);
    }
  };

  if (isLoading) return <p>Loading...</p>;

  return (
    <div className="space-y-8">
      <div className="bg-white p-6 rounded-2xl shadow">
        <h2 className="text-2xl font-bold mb-6">
          {editingId
            ? "Update Test Case"
            : "Create Test Case"}
        </h2>

        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-2 gap-4"
        >
          <input
            type="text"
            name="title"
            placeholder="Title"
            value={form.title}
            onChange={handleChange}
            className="border p-3 rounded-xl"
            required
          />

          <select
            name="severity"
            value={form.severity}
            onChange={handleChange}
            className="border p-3 rounded-xl"
          >
            <option>low</option>
            <option>medium</option>
            <option>high</option>
            <option>critical</option>
          </select>

          <textarea
            name="description"
            placeholder="Description"
            value={form.description}
            onChange={handleChange}
            className="border p-3 rounded-xl col-span-2"
            rows={3}
          />

          <textarea
            name="steps"
            placeholder="Steps"
            value={form.steps}
            onChange={handleChange}
            className="border p-3 rounded-xl col-span-2"
            rows={4}
          />

          <textarea
            name="expectedResult"
            placeholder="Expected Result"
            value={form.expectedResult}
            onChange={handleChange}
            className="border p-3 rounded-xl col-span-2"
            rows={3}
          />

          <select
            name="priority"
            value={form.priority}
            onChange={handleChange}
            className="border p-3 rounded-xl"
          >
            <option>low</option>
            <option>medium</option>
            <option>high</option>
          </select>

          <select
            name="environment"
            value={form.environment}
            onChange={handleChange}
            className="border p-3 rounded-xl"
          >
            <option>development</option>
            <option>staging</option>
            <option>production</option>
          </select>

          {/* SCREENSHOT UPLOAD */}
          <div className="col-span-2">
            <label className="block mb-2 font-semibold">
              Upload Screenshots
            </label>

            <input
              type="file"
              multiple
              accept="image/*"
              onChange={handleFileChange}
              className="border p-3 rounded-xl w-full"
            />
          </div>

          {/* PREVIEW IMAGES */}
          {previewImages.length > 0 && (
            <div className="col-span-2">
              <h3 className="font-semibold mb-3">
                Preview Images
              </h3>

              <div className="grid grid-cols-4 gap-4">
                {previewImages.map((image, index) => (
                  <img
                    key={index}
                    src={image}
                    alt="preview"
                    className="h-32 w-full object-cover rounded-xl border"
                  />
                ))}
              </div>
            </div>
          )}

          {/* EXISTING IMAGES */}
          {uploadedImages.length > 0 && (
            <div className="col-span-2">
              <h3 className="font-semibold mb-3">
                Uploaded Screenshots
              </h3>

              <div className="grid grid-cols-4 gap-4">
                {uploadedImages.map((img) => (
                  <img
                    key={img.id}
                    src={img.url}
                    alt="uploaded"
                    className="h-32 w-full object-cover rounded-xl border"
                  />
                ))}
              </div>
            </div>
          )}

          <button className="bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl col-span-2 transition">
            {editingId ? "Update" : "Create"}
          </button>
        </form>
      </div>

      {/* TABLE */}
      <div className="bg-white rounded-2xl shadow overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-4 text-left">Title</th>
              <th>Status</th>
              <th>Severity</th>
              <th>Priority</th>
              <th>Screenshots</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {testcases.map((item) => (
              <tr
                key={item.id}
                className="border-t hover:bg-gray-50"
              >
                <td className="p-4">{item.title}</td>

                <td>
                  <span className="px-3 py-1 bg-yellow-100 text-yellow-700 rounded-full text-sm">
                    {item.status}
                  </span>
                </td>

                <td>{item.severity}</td>

                <td>{item.priority}</td>

                <td>
                  <div className="flex gap-2">
                    {item.screenshots
                      ?.slice(0, 2)
                      .map((img) => (
                        <img
                          key={img.id}
                          src={img.url}
                          alt=""
                          className="h-12 w-12 rounded-lg object-cover border"
                        />
                      ))}
                  </div>
                </td>

                <td className="space-x-2">
                  <button
                    onClick={() => handleEdit(item)}
                    className="bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-1 rounded-lg"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() =>
                      handleDelete(item.id)
                    }
                    className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-lg"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TestCases;