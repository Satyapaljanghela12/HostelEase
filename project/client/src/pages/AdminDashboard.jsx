import React from 'react';
import ComplaintList from '../components/ComplaintList';

export default function AdminDashboard() {
  return (
    <div className="max-w-6xl mx-auto py-12 px-4">
      <h1 className="text-4xl font-bold mb-2">Admin Dashboard</h1>
      <p className="text-gray-600 mb-8">Manage all complaints, assign workers, and track resolution progress</p>
      <ComplaintList forAdmin={true} />
    </div>
  );
}
