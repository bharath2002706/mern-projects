import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const LoginPage: React.FC = () => {
  const [loginSuccess, setLoginSuccess] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Add authentication logic here
    setLoginSuccess(true);

    setTimeout(() => {
      navigate('/');
    }, 1000);
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center bg-gray-100 bg-cover bg-center"
      style={{
        backgroundImage: `url('https://cdn.pixabay.com/photo/2016/03/05/19/02/mango-1238253_1280.jpg')`,
      }}
    >
      <div className="bg-white bg-opacity-90 p-8 rounded shadow-md w-full max-w-sm">
        <h2 className="text-2xl font-bold mb-6 text-center">Login</h2>
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block text-sm font-medium mb-1">Email</label>
            <input
              type="email"
              className="w-full border px-3 py-2 rounded"
              placeholder="you@example.com"
              required
            />
          </div>
          <div className="mb-6">
            <label className="block text-sm font-medium mb-1">Password</label>
            <input
              type="password"
              className="w-full border px-3 py-2 rounded"
              placeholder="********"
              required
            />
          </div>
          <button
            type="submit"
            className="w-full bg-yellow-400 text-white py-2 rounded font-bold hover:bg-yellow-500"
          >
            Login
          </button>
        </form>

        {loginSuccess && (
          <div className="mt-4 text-green-600 font-medium text-center">
            Login successful! Redirecting...
          </div>
        )}

        <p className="mt-6 text-sm text-center">
          Don't have an account?{' '}
          <Link to="/signup" className="text-blue-600 hover:underline font-semibold">
            Sign up
          </Link>
        </p>
      </div>
    </div>
  );
};

export default LoginPage;
