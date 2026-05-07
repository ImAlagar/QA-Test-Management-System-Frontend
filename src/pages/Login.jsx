import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaBug, FaEye, FaEyeSlash, FaQuestionCircle } from 'react-icons/fa';
import { useAuth } from '../hooks/useAuth';

const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [userId, setUserId] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const [errors, setErrors] = useState({
    userId: '',
    password: '',
  });

  const validate = () => {
    let valid = true;
    const newErrors = {
      userId: '',
      password: '',
    };

    // USER ID VALIDATION
    if (!userId.trim()) {
      newErrors.userId = 'User ID is required';
      valid = false;
    }

    // PASSWORD VALIDATION
    if (!password.trim()) {
      newErrors.password = 'Password is required';
      valid = false;
    } else if (password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
      valid = false;
    }

    setErrors(newErrors);

    return valid;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validate()) return;

    await login(userId, password);

    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen flex bg-[#f3efff]">
      
      {/* LEFT SIDE */}
      <div className="w-full lg:w-[40%] bg-white flex items-center justify-center px-8">
        <div className="w-full max-w-sm">

          {/* LOGO */}
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-lg bg-indigo-600 flex items-center justify-center">
              <FaBug className="text-white text-lg" />
            </div>

            <div>
              <h1 className="text-xl font-bold text-indigo-700">
                TestOps Pro
              </h1>

              <p className="text-xs text-gray-500 mt-1">
                Welcome back. Enter your credentials to access the QA Suite.
              </p>
            </div>
          </div>

          {/* FORM */}
          <form onSubmit={handleSubmit} className="space-y-5">

            {/* USER ID */}
            <div>
              <label className="text-sm font-medium text-gray-700">
                User ID
              </label>

              <input
                type="text"
                placeholder="Enter your employee ID"
                value={userId}
                onChange={(e) => {
                  setUserId(e.target.value);

                  if (errors.userId) {
                    setErrors((prev) => ({
                      ...prev,
                      userId: '',
                    }));
                  }
                }}
                className={`w-full mt-2 px-4 py-3 rounded-lg border bg-gray-50 outline-none text-sm transition
                  ${
                    errors.userId
                      ? 'border-red-400 focus:ring-red-200'
                      : 'border-gray-300 focus:ring-indigo-300'
                  }
                  focus:ring-2`}
              />

              {errors.userId && (
                <p className="text-xs text-red-500 mt-2">
                  ○ {errors.userId}
                </p>
              )}
            </div>

            {/* PASSWORD */}
            <div>
              <div className="flex items-center justify-between">
                <label className="text-sm font-medium text-gray-700">
                  Password
                </label>

                <button
                  type="button"
                  className="text-xs text-indigo-600 hover:text-indigo-700"
                >
                  Forgot?
                </button>
              </div>

              <div className="relative mt-2">
                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);

                    if (errors.password) {
                      setErrors((prev) => ({
                        ...prev,
                        password: '',
                      }));
                    }
                  }}
                  className={`w-full px-4 py-3 rounded-lg border bg-gray-50 outline-none text-sm transition
                    ${
                      errors.password
                        ? 'border-red-400 focus:ring-red-200'
                        : 'border-gray-300 focus:ring-indigo-300'
                    }
                    focus:ring-2`}
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"
                >
                  {showPassword ? <FaEyeSlash /> : <FaEye />}
                </button>
              </div>

              {errors.password && (
                <p className="text-xs text-red-500 mt-2">
                  ○ {errors.password}
                </p>
              )}
            </div>

            {/* REMEMBER */}
            <div className="flex items-center gap-2">
              <input type="checkbox" />

              <p className="text-xs text-gray-500">
                Remember me for 30 days
              </p>
            </div>

            {/* LOGIN BUTTON */}
            <button
              type="submit"
              className="w-full bg-indigo-600 hover:bg-indigo-700 transition-all duration-200 text-white font-semibold py-3 rounded-lg shadow-md"
            >
              Login
            </button>
          </form>

          {/* FOOTER */}
          <p className="text-xs text-center text-gray-500 mt-8">
            Don&apos;t have an account?{' '}
            <span className="text-indigo-600 cursor-pointer">
              Contact Administrator
            </span>
          </p>
        </div>
      </div>

      {/* RIGHT SIDE */}
      <div className="hidden lg:flex w-[60%] relative items-center justify-center bg-[#f3efff] overflow-hidden">

        {/* TOP CARD */}
        <div className="absolute top-16 left-16 bg-white rounded-xl shadow-lg px-5 py-3">
          <p className="text-[10px] uppercase text-gray-400 font-semibold">
            Test Coverage
          </p>

          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-green-500"></div>

            <span className="font-bold text-xl text-gray-800">
              99.8%
            </span>
          </div>
        </div>

        {/* MAIN IMAGE */}
        <div className="w-[500px]">
          <div className="bg-[#07111f] rounded-3xl p-8 shadow-2xl">
            <img
              src="https://images.unsplash.com/photo-1633419461186-7d40a38105ec?q=80&w=1200&auto=format&fit=crop"
              alt="testing"
              className="rounded-2xl w-full h-[320px] object-cover"
            />
          </div>

          <div className="text-center mt-10">
            <h2 className="text-4xl font-bold text-[#1f1b4b]">
              Precision Testing Ecosystem
            </h2>

            <p className="text-gray-500 mt-4 leading-relaxed">
              The industry-standard platform for enterprise-grade quality
              assurance and continuous integration monitoring.
            </p>
          </div>
        </div>

        {/* BOTTOM CARD */}
        <div className="absolute bottom-24 right-16 bg-white rounded-xl shadow-lg px-5 py-4">
          <p className="text-[10px] uppercase text-gray-400 font-semibold">
            Bugs Resolved
          </p>

          <h3 className="text-2xl font-bold text-gray-800">
            1,240
          </h3>
        </div>

        {/* STATUS */}
        <div className="absolute bottom-5 right-8 flex items-center gap-2 text-xs text-gray-500">
          <FaQuestionCircle className="text-indigo-500" />

          <span>System Status: All Operational</span>
        </div>
      </div>
    </div>
  );
};

export default Login;