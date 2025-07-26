import backgroundImage from '../assets/pictures/background-1.jpg';

const Register = () => (
  <div
    className="min-h-screen flex items-center justify-center bg-cover bg-center"
    style={{ backgroundImage: `url(${backgroundImage})` }}
  >
    <div className="bg-white bg-opacity-80 backdrop-blur-md p-8 rounded-xl shadow-2xl w-full max-w-md">
      <h2 className="text-3xl font-bold mb-6 text-center text-blue-700 drop-shadow">Register</h2>
      <div className="mb-4 text-center font-medium">Choose account type: Guest or Owner</div>
      <form className="flex flex-col gap-4">
        <input className="border p-2 rounded bg-white bg-opacity-90" placeholder="First Name" />
        <input className="border p-2 rounded bg-white bg-opacity-90" placeholder="Last Name" />
        <input className="border p-2 rounded bg-white bg-opacity-90" placeholder="Email" />
        <input className="border p-2 rounded bg-white bg-opacity-90" placeholder="Password" type="password" />
        <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded shadow hover:bg-blue-700 transition">Register</button>
      </form>
    </div>
  </div>
);

export default Register;