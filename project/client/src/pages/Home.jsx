import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Home() {
  const { isAuthenticated, user } = useAuth();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white">
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Welcome to HostelEase
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-8">
            A comprehensive digital platform designed for hostel residents to easily report and manage complaints,
            ensuring a comfortable and well-maintained living environment.
          </p>

          {isAuthenticated ? (
            <div className="flex gap-4 justify-center">
              {user?.role === 'student' && (
                <>
                  <Link
                    to="/raise-complaint"
                    className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
                  >
                    Raise a Complaint
                  </Link>
                  <Link
                    to="/my-complaints"
                    className="bg-gray-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-gray-700 transition"
                  >
                    View My Complaints
                  </Link>
                </>
              )}
              {user?.role === 'admin' && (
                <Link
                  to="/admin"
                  className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
                >
                  Go to Admin Dashboard
                </Link>
              )}
            </div>
          ) : (
            <div className="flex gap-4 justify-center">
              <Link
                to="/login"
                className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="bg-gray-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-gray-700 transition"
              >
                Register
              </Link>
            </div>
          )}
        </div>

        <div className="mt-20 grid md:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-lg shadow-md">
            <div className="text-4xl mb-4">📝</div>
            <h3 className="text-xl font-bold mb-3">Easy Complaint Filing</h3>
            <p className="text-gray-600">
              Submit complaints with detailed descriptions and photos for quick resolution.
            </p>
          </div>

          <div className="bg-white p-8 rounded-lg shadow-md">
            <div className="text-4xl mb-4">📊</div>
            <h3 className="text-xl font-bold mb-3">Real-time Tracking</h3>
            <p className="text-gray-600">
              Monitor your complaints from Pending to Resolved with instant status updates.
            </p>
          </div>

          <div className="bg-white p-8 rounded-lg shadow-md">
            <div className="text-4xl mb-4">👥</div>
            <h3 className="text-xl font-bold mb-3">Admin Management</h3>
            <p className="text-gray-600">
              Wardens can manage all complaints and assign workers for efficient resolution.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
