/* eslint-disable react/prop-types */
import { useEffect, useState } from "react";
import useBugs from "../hooks/useBugs";
import uploadService from "../services/uploadService";

const initialForm = {
  title: "",
  description: "",
  stepsToReproduce: "",
  severity: "medium",
  status: "open",
  environment: "staging",
};

const Bugs = () => {
  const [form, setForm] = useState(initialForm);

  const [editingId, setEditingId] = useState(null);

  const [selectedFiles, setSelectedFiles] = useState([]);
  const [previewImages, setPreviewImages] = useState([]);
  const [uploadedImages, setUploadedImages] = useState([]);

  const {
    data,
    isLoading,
    createBug,
    updateBug,
    deleteBug,
  } = useBugs();

  const bugs = data?.data || [];

  useEffect(() => {
    return () => {
      previewImages.forEach((url) =>
        URL.revokeObjectURL(url)
      );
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

  const uploadScreenshots = async (bugId) => {
    if (!selectedFiles.length) return [];

    const formData = new FormData();

    selectedFiles.forEach((file) => {
      formData.append("screenshots", file);
    });

    formData.append("bugId", bugId);

    const response =
      await uploadService.uploadMultipleBugScreenshots(
        formData
      );

    return response?.data?.data || [];
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editingId) {
        await updateBug({
          id: editingId,
          data: form,
        });

        if (selectedFiles.length > 0) {
          await uploadScreenshots(editingId);
        }

        setEditingId(null);
      } else {
        const response = await createBug(form);

        const bugId = response?.data?.data?.id;

        if (bugId && selectedFiles.length > 0) {
          await uploadScreenshots(bugId);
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

  const handleEdit = async (bug) => {
    setEditingId(bug.id);

    setForm({
      title: bug.title,
      description: bug.description,
      stepsToReproduce:
        bug.stepsToReproduce,
      severity: bug.severity,
      status: bug.status,
      environment: bug.environment,
    });

    try {
      const response =
        await uploadService.getBugScreenshots(
          bug.id
        );

      setUploadedImages(
        response?.data?.data || []
      );
    } catch (error) {
      console.log(error);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Delete bug?")) {
      await deleteBug(id);
    }
  };

  if (isLoading) return <p>Loading...</p>;

  return (
    <div className="space-y-8">
      {/* FORM */}
      <div className="bg-white p-6 rounded-2xl shadow">
        <h2 className="text-2xl font-bold mb-6">
          {editingId
            ? "Update Bug"
            : "Create Bug"}
        </h2>

        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-2 gap-4"
        >
          <input
            type="text"
            name="title"
            placeholder="Bug title"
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
            name="stepsToReproduce"
            placeholder="Steps To Reproduce"
            value={form.stepsToReproduce}
            onChange={handleChange}
            className="border p-3 rounded-xl col-span-2"
            rows={4}
          />

          <select
            name="status"
            value={form.status}
            onChange={handleChange}
            className="border p-3 rounded-xl"
          >
            <option>open</option>
            <option>in-progress</option>
            <option>resolved</option>
            <option>closed</option>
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

          {/* IMAGE UPLOAD */}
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
                {previewImages.map(
                  (image, index) => (
                    <img
                      key={index}
                      src={image}
                      alt="preview"
                      className="h-32 w-full object-cover rounded-xl border"
                    />
                  )
                )}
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

          <button className="bg-red-600 hover:bg-red-700 text-white py-3 rounded-xl col-span-2 transition">
            {editingId
              ? "Update Bug"
              : "Create Bug"}
          </button>
        </form>
      </div>

      {/* TABLE */}
      <div className="bg-white rounded-2xl shadow overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-4 text-left">
                Title
              </th>

              <th>Status</th>

              <th>Severity</th>

              <th>Environment</th>

              <th>Screenshots</th>

              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {bugs.map((bug) => (
              <tr
                key={bug.id}
                className="border-t hover:bg-gray-50"
              >
                <td className="p-4">
                  {bug.title}
                </td>

                <td>
                  <span className="px-3 py-1 bg-yellow-100 text-yellow-700 rounded-full text-sm">
                    {bug.status}
                  </span>
                </td>

                <td>{bug.severity}</td>

                <td>{bug.environment}</td>

                <td>
                  <div className="flex gap-2">
                    {bug.screenshots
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
                    onClick={() =>
                      handleEdit(bug)
                    }
                    className="bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-1 rounded-lg"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() =>
                      handleDelete(bug.id)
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

export default Bugs;