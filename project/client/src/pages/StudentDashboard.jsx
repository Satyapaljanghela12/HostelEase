import React from 'react';
import ComplaintList from '../components/ComplaintList';

export default function StudentDashboard() {
  return (
    <div className="max-w-4xl mx-auto py-12 px-4">
      <h1 className="text-4xl font-bold mb-8">Your Complaint History</h1>
      <ComplaintList forAdmin={false} />
    </div>
  );
}
