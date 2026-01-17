import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { BookOpen, ArrowLeft, Mail, GraduationCap, Edit, LogOut } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Avatar, AvatarFallback } from '../components/ui/avatar';
import { Badge } from '../components/ui/badge';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';

const Profile = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [userMaterials, setUserMaterials] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUserMaterials = async () => {
      try {
        const response = await axios.get('http://localhost:5000/api/materials');
        setUserMaterials(response.data);
      } catch (error) {
        console.error('Failed to fetch user materials:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchUserMaterials();
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 via-blue-50 to-emerald-50">
      <nav className="bg-white/70 backdrop-blur-md border-b border-teal-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate('/dashboard')}>
            <BookOpen className="w-8 h-8 text-teal-600" />
            <span className="text-2xl font-bold bg-gradient-to-r from-teal-600 to-blue-600 bg-clip-text text-transparent">
              BookXchange
            </span>
          </div>
          <Button variant="outline" onClick={() => navigate('/dashboard')} className="border-teal-600 text-teal-600">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
        </div>
      </nav>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl p-8 border border-white mb-8"
        >
          <div className="flex items-start justify-between mb-6">
            <div className="flex items-center gap-6">
              <Avatar className="w-24 h-24">
                <AvatarFallback className="bg-gradient-to-br from-teal-500 to-blue-500 text-white text-3xl">
                  {user?.avatar}
                </AvatarFallback>
              </Avatar>
              <div>
                <h1 className="text-3xl font-bold text-gray-900 mb-2">{user?.name}</h1>
                <div className="flex items-center gap-2 text-gray-600 mb-2">
                  <Mail className="w-4 h-4" />
                  <span>{user?.email}</span>
                </div>
                <div className="flex gap-2">
                  <Badge className="bg-gradient-to-r from-teal-500 to-blue-500 text-white">
                    {user?.stream}
                  </Badge>
                  <Badge variant="outline">Semester {user?.semester}</Badge>
                </div>
              </div>
            </div>
            <Button
              onClick={() => setIsEditing(!isEditing)}
              variant="outline"
              className="border-teal-600 text-teal-600"
            >
              <Edit className="w-4 h-4 mr-2" />
              Edit Profile
            </Button>
          </div>

          <div className="grid grid-cols-3 gap-4 pt-6 border-t border-gray-200">
            <div className="text-center">
              <p className="text-3xl font-bold text-teal-600">{userMaterials.length}</p>
              <p className="text-gray-600 mt-1">Materials Uploaded</p>
            </div>
            <div className="text-center">
              <p className="text-3xl font-bold text-blue-600">12</p>
              <p className="text-gray-600 mt-1">Exchanges</p>
            </div>
            <div className="text-center">
              <p className="text-3xl font-bold text-emerald-600">8</p>
              <p className="text-gray-600 mt-1">Reviews</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl p-8 border border-white"
        >
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Your Uploaded Materials</h2>
          {userMaterials.length > 0 ? (
            <div className="space-y-4">
              {userMaterials.map((material) => (
                <motion.div
                  key={material.id}
                  whileHover={{ scale: 1.02 }}
                  className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl border border-gray-100 hover:shadow-md transition-all cursor-pointer"
                  onClick={() => navigate(`/material/${material.id}`)}
                >
                  <div
                    className="w-20 h-24 rounded-lg flex items-center justify-center"
                    style={{ background: material.image }}
                  >
                    <BookOpen className="w-8 h-8 text-white/70" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900 mb-1">{material.title}</h3>
                    <div className="flex gap-2">
                      <Badge variant="outline" className="text-xs">
                        {material.stream}
                      </Badge>
                      <Badge variant="outline" className="text-xs">
                        Sem {material.semester}
                      </Badge>
                    </div>
                  </div>
                  <div className="text-right">
                    {material.type === 'sell' ? (
                      <p className="text-xl font-bold text-teal-600">₹{material.price}</p>
                    ) : (
                      <Badge className="bg-blue-100 text-blue-700">Exchange</Badge>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <BookOpen className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-600 mb-4">You haven't uploaded any materials yet</p>
              <Button
                onClick={() => navigate('/add-material')}
                className="bg-gradient-to-r from-teal-600 to-blue-600 hover:from-teal-700 hover:to-blue-700 text-white"
              >
                Add Your First Material
              </Button>
            </div>
          )}
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="mt-8 text-center"
        >
          <Button
            onClick={handleLogout}
            variant="outline"
            className="border-red-600 text-red-600 hover:bg-red-50"
          >
            <LogOut className="w-4 h-4 mr-2" />
            Logout
          </Button>
        </motion.div>
      </div>
    </div>
  );
};

export default Profile;
