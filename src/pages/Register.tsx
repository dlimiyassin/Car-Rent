const Register = () => (
  <div className="max-w-md mx-auto py-8">
    <h2 className="text-2xl font-bold mb-4">Register</h2>
    <div className="bg-white rounded shadow p-6">
      {/* Registration form placeholder */}
      <div className="mb-4">Choose account type: Guest or Owner</div>
      <form className="flex flex-col gap-4">
        <input className="border p-2 rounded" placeholder="First Name" />
        <input className="border p-2 rounded" placeholder="Last Name" />
        <input className="border p-2 rounded" placeholder="Email" />
        <input className="border p-2 rounded" placeholder="Password" type="password" />
        <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded">Register</button>
      </form>
    </div>
  </div>
);

export default Register; 