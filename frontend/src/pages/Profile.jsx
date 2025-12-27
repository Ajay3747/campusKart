import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import UserProfile from '../components/UserProfile';
import ItemCard from '../components/ItemCard';
import { ShoppingBag, Star, LayoutDashboard, LogOut, Edit2 } from 'lucide-react';

const API_URL = "http://localhost:5000/api";

export default function Profile() {
  const navigate = useNavigate();
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [userListings, setUserListings] = useState([]);
  const [userPurchases, setUserPurchases] = useState([]);

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const isAdmin = localStorage.getItem('isAdmin');

        // Prevent admin from accessing user profile
        if (isAdmin === 'true') {
          navigate('/admin-dashboard');
          return;
        }

        // Try to get stored data first
        const storedData = localStorage.getItem('userData');
        if (storedData) {
          try {
            const parsedData = JSON.parse(storedData);
            setUserData(parsedData);

            // Load user's listings from localStorage
            const allListings = JSON.parse(localStorage.getItem('listings') || '[]');
            const userOwnListings = allListings.filter(
              listing => listing.sellerName === parsedData.username
            );
            setUserListings(userOwnListings);

            // Load user's purchases from localStorage
            const allPurchases = JSON.parse(localStorage.getItem('purchases') || '[]');
            const userOwnPurchases = allPurchases.filter(
              purchase => purchase.buyerName === parsedData.username
            );
            setUserPurchases(userOwnPurchases);
          } catch (parseError) {
            console.error('Error parsing stored data:', parseError);
          }
        } else {
          // No stored data, redirect to login
          navigate('/');
          return;
        }

        // Try to fetch fresh data from backend if token exists
        const userId = localStorage.getItem('userId');
        const token = localStorage.getItem('token');

        if (userId && token) {
          try {
            const response = await fetch(`${API_URL}/auth/user/${userId}`, {
              method: 'GET',
              headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
              }
            });

            if (response.ok) {
              const data = await response.json();
              setUserData(data);
              localStorage.setItem('userData', JSON.stringify(data));

              // Reload user's listings
              const allListings = JSON.parse(localStorage.getItem('listings') || '[]');
              const userOwnListings = allListings.filter(
                listing => listing.sellerName === data.username
              );
              setUserListings(userOwnListings);

              // Reload user's purchases
              const allPurchases = JSON.parse(localStorage.getItem('purchases') || '[]');
              const userOwnPurchases = allPurchases.filter(
                purchase => purchase.buyerName === data.username
              );
              setUserPurchases(userOwnPurchases);
            }
          } catch (fetchErr) {
            console.error('Error fetching fresh user data:', fetchErr);
            // Use stored data, don't throw error
          }
        }
      } catch (err) {
        console.error('Error in profile:', err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchUserData();
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('userId');
    localStorage.removeItem('isAdmin');
    localStorage.removeItem('userData');
    navigate('/');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-950 p-8 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-yellow-400 mx-auto mb-4"></div>
          <p className="text-white text-lg">Loading your profile...</p>
        </div>
      </div>
    );
  }

  if (!userData) {
    return (
      <div className="min-h-screen bg-gray-950 p-8 flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-400 text-lg mb-4">Failed to load profile</p>
          {error && <p className="text-gray-400 text-sm mb-6">{error}</p>}
          <button
            onClick={() => navigate('/home')}
            className="px-6 py-2 bg-yellow-400 text-gray-900 rounded-lg font-semibold hover:bg-yellow-500 transition"
          >
            Go Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-950 p-8">
      <div className="max-w-4xl mx-auto">
        {/* User Header Card */}
        <div className="bg-gradient-to-r from-yellow-600 to-orange-600 rounded-3xl shadow-2xl p-8 mb-8">
          <div className="flex items-start justify-between">
            <div>
              <h1 className="text-4xl font-bold text-white mb-2">{userData.username}</h1>
              <p className="text-sm text-gray-100 italic">Member since {userData.createdAt ? new Date(userData.createdAt).toLocaleDateString() : 'N/A'}</p>
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => {}}
                className="p-3 bg-white/20 hover:bg-white/30 rounded-lg transition"
                title="Edit Profile"
              >
                <Edit2 size={20} className="text-white" />
              </button>
              <button
                onClick={handleLogout}
                className="px-4 py-3 bg-red-500 hover:bg-red-600 rounded-lg font-semibold transition flex items-center gap-2"
              >
                <LogOut size={20} />
                Logout
              </button>
            </div>
          </div>
        </div>

        {/* All Signup Details Section */}
        <div className="bg-gray-900 rounded-3xl shadow-2xl p-8 mb-12 border border-gray-800">
          <h2 className="text-2xl font-bold text-white mb-8 pb-4 border-b border-gray-700">Profile Information</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Personal Details */}
            <div>
              <h3 className="text-lg font-semibold text-yellow-400 mb-4">Personal Details</h3>
              <div className="space-y-4">
                <div>
                  <p className="text-gray-400 text-sm font-semibold mb-1">Username</p>
                  <p className="text-white text-lg">{userData.username}</p>
                </div>
                <div>
                  <p className="text-gray-400 text-sm font-semibold mb-1">Phone Number</p>
                  <p className="text-white text-lg">{userData.phone}</p>
                </div>
              </div>
            </div>

            {/* Academic Details */}
            <div>
              <h3 className="text-lg font-semibold text-yellow-400 mb-4">Academic Details</h3>
              <div className="space-y-4">
                <div>
                  <p className="text-gray-400 text-sm font-semibold mb-1">Roll Number</p>
                  <p className="text-white text-lg">{userData.rollNo}</p>
                </div>
                <div>
                  <p className="text-gray-400 text-sm font-semibold mb-1">Department</p>
                  <p className="text-white text-lg">{userData.department}</p>
                </div>
              </div>
            </div>

            {/* Contact Details */}
            <div>
              <h3 className="text-lg font-semibold text-yellow-400 mb-4">Contact Details</h3>
              <div className="space-y-4">
                <div>
                  <p className="text-gray-400 text-sm font-semibold mb-1">College Email</p>
                  <p className="text-white text-lg break-words">{userData.collegeEmail}</p>
                </div>
              </div>
            </div>

            {/* Account Details */}
            <div>
              <h3 className="text-lg font-semibold text-yellow-400 mb-4">Account Details</h3>
              <div className="space-y-4">
                <div>
                  <p className="text-gray-400 text-sm font-semibold mb-1">Account Created</p>
                  <p className="text-white text-lg">
                    {userData.createdAt 
                      ? new Date(userData.createdAt).toLocaleDateString('en-US', { 
                          year: 'numeric', 
                          month: 'long', 
                          day: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit'
                        })
                      : 'N/A'
                    }
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ID Card Section */}
        {userData.idCardUrl && (
          <div className="bg-gray-900 rounded-3xl shadow-2xl p-8 mb-12 border border-gray-800">
            <h2 className="text-2xl font-bold text-white mb-6">ID Verification</h2>
            <div className="bg-gray-800 rounded-xl p-6 flex items-center justify-center min-h-80">
              <img
                src={`http://localhost:5000${userData.idCardUrl}`}
                alt="ID Card"
                className="max-w-sm max-h-96 rounded-lg border-2 border-yellow-400 object-contain"
                onError={(e) => {
                  console.error('Image failed to load:', userData.idCardUrl);
                  e.target.src = 'https://via.placeholder.com/400x300?text=ID+Card+Not+Found';
                }}
              />
            </div>
          </div>
        )}

        {/* User Dashboard Section */}
        <div className="bg-gray-900 rounded-3xl shadow-2xl p-8 mb-12">
          <div className="flex items-center text-yellow-400 mb-6">
            <LayoutDashboard size={28} className="mr-3" />
            <h2 className="text-3xl font-bold">My Dashboard</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-center text-white">
            <div className="bg-gray-800 p-6 rounded-xl border border-gray-700 hover:border-yellow-400 transition-colors">
              <h3 className="text-xl font-bold mb-2">Items for Sale</h3>
              <p className="text-4xl font-extrabold text-yellow-400">{userListings.length}</p>
            </div>
            <div className="bg-gray-800 p-6 rounded-xl border border-gray-700 hover:border-yellow-400 transition-colors">
              <h3 className="text-xl font-bold mb-2">Purchases Made</h3>
              <p className="text-4xl font-extrabold text-yellow-400">{userPurchases.length}</p>
            </div>
          </div>
        </div>
        
        {/* My Listings Section */}
        <div className="mb-12">
          <div className="flex items-center text-white mb-6">
            <ShoppingBag size={28} className="text-yellow-400 mr-3" />
            <h2 className="text-3xl font-bold">My Listings</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {userListings.length > 0 ? (
              userListings.map(item => (
                <ItemCard key={item.id} {...item} />
              ))
            ) : (
              <p className="text-gray-400 italic">You have no active listings.</p>
            )}
          </div>
        </div>
        
        {/* Purchase History Section */}
        <div>
          <div className="flex items-center text-white mb-6">
            <Star size={28} className="text-yellow-400 mr-3" />
            <h2 className="text-3xl font-bold">Purchase History</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {userPurchases.length > 0 ? (
              userPurchases.map(item => (
                <ItemCard key={item.id} {...item} />
              ))
            ) : (
              <p className="text-gray-400 italic">Your purchase history is empty.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}