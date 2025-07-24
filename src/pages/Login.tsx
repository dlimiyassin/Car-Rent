const Login = () => (
  <div className="max-w-md mx-auto py-8">
    <h2 className="text-2xl font-bold mb-4">Login</h2>
    <div className="bg-white rounded shadow p-6">
      {/* Login form placeholder */}
      <form className="flex flex-col gap-4">
        <input className="border p-2 rounded" placeholder="Email" />
        <input className="border p-2 rounded" placeholder="Password" type="password" />
        <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded">Login</button>
      </form>
    </div>
  </div>
);

export default Login; 