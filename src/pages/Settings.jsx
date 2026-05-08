import { useState } from "react";
import useAuth from "../hooks/useAuth";

const Settings = () => {
  const { user, updateProfile, changePassword } = useAuth();

  const [profileData, setProfileData] = useState({
    name: user?.name || "",
    email: user?.email || "",
  });

  const [passwordData, setPasswordData] = useState({
    currentPassword: "",
    newPassword: "",
  });

  const [message, setMessage] = useState("");

  const handleProfileSubmit = async (e) => {
    e.preventDefault();

    const response = await updateProfile(profileData);

    setMessage(
      response.success
        ? "Profile updated successfully"
        : response.message
    );
  };

  const handlePasswordSubmit = async (e) => {
    e.preventDefault();

    const response = await changePassword(passwordData);

    setMessage(
      response.success
        ? "Password updated successfully"
        : response.message
    );
  };

  return (
    <div className="space-y-8">
      <div className="bg-white p-6 rounded-xl shadow">
        <h2 className="text-xl font-bold mb-4">
          Update Profile
        </h2>

        <form
          onSubmit={handleProfileSubmit}
          className="space-y-4"
        >
          <input
            type="text"
            placeholder="Name"
            className="w-full border p-3 rounded-lg"
            value={profileData.name}
            onChange={(e) =>
              setProfileData({
                ...profileData,
                name: e.target.value,
              })
            }
          />

          <input
            type="email"
            placeholder="Email"
            className="w-full border p-3 rounded-lg"
            value={profileData.email}
            onChange={(e) =>
              setProfileData({
                ...profileData,
                email: e.target.value,
              })
            }
          />

          <button className="bg-blue-600 text-white px-6 py-3 rounded-lg">
            Update Profile
          </button>
        </form>
      </div>

      <div className="bg-white p-6 rounded-xl shadow">
        <h2 className="text-xl font-bold mb-4">
          Change Password
        </h2>

        <form
          onSubmit={handlePasswordSubmit}
          className="space-y-4"
        >
          <input
            type="password"
            placeholder="Current Password"
            className="w-full border p-3 rounded-lg"
            value={passwordData.currentPassword}
            onChange={(e) =>
              setPasswordData({
                ...passwordData,
                currentPassword: e.target.value,
              })
            }
          />

          <input
            type="password"
            placeholder="New Password"
            className="w-full border p-3 rounded-lg"
            value={passwordData.newPassword}
            onChange={(e) =>
              setPasswordData({
                ...passwordData,
                newPassword: e.target.value,
              })
            }
          />

          <button className="bg-green-600 text-white px-6 py-3 rounded-lg">
            Change Password
          </button>
        </form>

        {message && (
          <div className="mt-4 text-sm text-blue-600">
            {message}
          </div>
        )}
      </div>
    </div>
  );
};

export default Settings;