import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

export default function ComplaintList({ forAdmin = false }) {
  const { token } = useAuth();
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [categoryFilter, setCategoryFilter] = useState('All');

  useEffect(() => {
    fetchComplaints();
  }, []);

  const fetchComplaints = async () => {
    try {
      setLoading(true);
      const endpoint = forAdmin ? '/api/complaints' : '/api/complaints/user';
      const response = await axios.get(endpoint, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setComplaints(response.data.complaints);
      setError('');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch complaints');
    } finally {
      setLoading(false);
    }
  };

  const getStatusBadgeColor = (status) => {
    switch (status) {
      case 'Pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'In Progress':
        return 'bg-blue-100 text-blue-800';
      case 'Resolved':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const handleStatusUpdate = async (complaintId, newStatus) => {
    try {
      await axios.put(
        `/api/complaints/${complaintId}`,
        { status: newStatus },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setComplaints(prev =>
        prev.map(c => (c._id === complaintId ? { ...c, status: newStatus } : c))
      );
    } catch (err) {
      alert('Failed to update status');
    }
  };

  const filteredComplaints = complaints.filter(complaint => {
    const statusMatch = statusFilter === 'All' || complaint.status === statusFilter;
    const categoryMatch = categoryFilter === 'All' || complaint.category === categoryFilter;
    return statusMatch && categoryMatch;
  });

  if (loading) return <div className="text-center py-8">Loading complaints...</div>;
  if (error) return <div className="p-4 bg-red-100 text-red-700 rounded">{error}</div>;

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-6">
        {forAdmin ? 'All Complaints' : 'Your Complaints'}
      </h2>

      <div className="flex gap-4 mb-6">
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="border border-gray-300 rounded px-3 py-2"
        >
          <option>All Statuses</option>
          <option>Pending</option>
          <option>In Progress</option>
          <option>Resolved</option>
        </select>

        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          className="border border-gray-300 rounded px-3 py-2"
        >
          <option>All Categories</option>
          <option>Water</option>
          <option>Electricity</option>
          <option>Food</option>
          <option>Other</option>
        </select>
      </div>

      {filteredComplaints.length === 0 ? (
        <p className="text-gray-500 text-center py-8">No complaints found</p>
      ) : (
        <div className="grid gap-4">
          {filteredComplaints.map(complaint => (
            <div key={complaint._id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition">
              <div className="flex justify-between items-start mb-2">
                <h3 className="font-semibold text-lg">{complaint.description.substring(0, 50)}...</h3>
                <span className={`px-3 py-1 rounded-full text-sm font-semibold ${getStatusBadgeColor(complaint.status)}`}>
                  {complaint.status}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-4 text-sm text-gray-600 mb-3">
                <p>Category: {complaint.category}</p>
                <p>Room: {complaint.roomNo}</p>
                {forAdmin && complaint.studentId && (
                  <p>Student: {complaint.studentId.name}</p>
                )}
                <p>Date: {new Date(complaint.createdAt).toLocaleDateString()}</p>
              </div>

              {complaint.imageUrl && (
                <img
                  src={complaint.imageUrl}
                  alt="Complaint"
                  className="w-full h-40 object-cover rounded mb-3"
                />
              )}

              {forAdmin && (
                <div className="flex gap-2 mt-4">
                  <select
                    value={complaint.status}
                    onChange={(e) => handleStatusUpdate(complaint._id, e.target.value)}
                    className="border border-gray-300 rounded px-2 py-1 text-sm"
                  >
                    <option>Pending</option>
                    <option>In Progress</option>
                    <option>Resolved</option>
                  </select>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
