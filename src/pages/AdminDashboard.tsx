import React from 'react';

const AdminDashboard = () => {
  return (
    <div className="max-w-6xl mx-auto py-8">
      <h2 className="text-3xl font-bold mb-6">Admin Dashboard</h2>
      <div className="mb-8">
        <h3 className="text-xl font-semibold mb-2">Manage Vehicles</h3>
        {/* Vehicle management UI will go here */}
      </div>
      <div className="mb-8">
        <h3 className="text-xl font-semibold mb-2">Manage Vehicle Availability</h3>
        {/* Vehicle availability management UI will go here */}
      </div>
      <div className="mb-8">
        <h3 className="text-xl font-semibold mb-2">Manage Vehicle Images</h3>
        {/* Vehicle image management UI will go here */}
      </div>
      <div>
        <h3 className="text-xl font-semibold mb-2">Manage Users</h3>
        {/* User management UI will go here */}
      </div>
    </div>
  );
};

export default AdminDashboard; 