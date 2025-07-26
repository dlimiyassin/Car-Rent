import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { authService } from '../services/authService';
import backgroundImage from '../assets/pictures/background-1.jpg';

// Type guard for error with response
function isAxiosError(error: unknown): error is { response: { data: { message?: string } } } {
  if (
    typeof error === 'object' &&
    error !== null &&
    'response' in error
  ) {
    const resp = (error as { response?: unknown }).response;
    if (
      typeof resp === 'object' &&
      resp !== null &&
      'data' in resp
    ) {
      return true;
    }
  }
  return false;
}
// Type guard for error with message
function isErrorWithMessage(error: unknown): error is { message: string } {
  return (
    typeof error === 'object' &&
    error !== null &&
    'message' in error &&
    typeof (error as { message?: unknown }).message === 'string'
  );
}

const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    try {
      await authService.login(username, password);
      navigate("/Admin-dashboard");
    } catch (err: unknown) {
      console.error("Login error", err);
      let message = "Login failed. Please try again.";
      if (isAxiosError(err) && typeof err.response.data.message === 'string') {
        message = err.response.data.message;
      } else if (isErrorWithMessage(err)) {
        message = err.message;
      }
      setError(message);
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center bg-cover bg-center"
      style={{ backgroundImage: `url(${backgroundImage})` }}
    >
      <form
        onSubmit={handleLogin}
        className="bg-white bg-opacity-80 backdrop-blur-md p-8 rounded-xl shadow-2xl w-full max-w-sm"
      >
        <h2 className="text-3xl font-bold mb-6 text-center text-blue-700 drop-shadow">Login</h2>

        {error && (
          <div className="bg-red-100 text-red-700 p-2 rounded mb-4 text-sm text-center">
            {error}
          </div>
        )}

        <div className="mb-4">
          <label className="block text-gray-700 mb-1 font-semibold" htmlFor="username">
            Email
          </label>
          <input
            type="email"
            id="username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="w-full px-3 py-2 border rounded shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400 bg-white bg-opacity-90"
            placeholder="Email"
            required
          />
        </div>

        <div className="mb-6">
          <label className="block text-gray-700 mb-1 font-semibold" htmlFor="password">
            Password
          </label>
          <input
            type="password"
            id="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-3 py-2 border rounded shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400 bg-white bg-opacity-90"
            placeholder="Password"
            required
          />
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded transition duration-200 shadow"
        >
          Log In
        </button>
      </form>
    </div>
  );
};

export default Login;
