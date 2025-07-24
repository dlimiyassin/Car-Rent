const VehiclesList = () => (
  <div className="max-w-6xl mx-auto py-8">
    <h2 className="text-2xl font-bold mb-6">Available Vehicles</h2>
    <form className="flex flex-wrap gap-4 mb-8">
      <input className="border p-2 rounded w-40" placeholder="Brand" />
      <input className="border p-2 rounded w-40" placeholder="Model" />
      <select className="border p-2 rounded w-40">
        <option value="">Type</option>
        <option value="Sedan">Sedan</option>
        <option value="SUV">SUV</option>
        <option value="Electric">Electric</option>
      </select>
      <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded">Filter</button>
    </form>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {/* Vehicle cards placeholder */}
      <div className="bg-white rounded shadow p-4">Vehicle 1</div>
      <div className="bg-white rounded shadow p-4">Vehicle 2</div>
      <div className="bg-white rounded shadow p-4">Vehicle 3</div>
    </div>
  </div>
);

export default VehiclesList; 