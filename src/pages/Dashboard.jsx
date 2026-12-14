import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Search, BookOpen, LogOut, User } from 'lucide-react';
import { Input } from '../components/ui/input';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Avatar, AvatarFallback } from '../components/ui/avatar';
import { useAuth } from '../context/AuthContext';
import { streams } from '../data/mock';
import MaterialCard from '../components/MaterialCard';
import { toast } from '../hooks/use-toast';
import api from '../lib/api';

const Dashboard = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [selectedStream, setSelectedStream] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [materials, setMaterials] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');

  useEffect(() => {
    const fetchMaterials = async () => {
      try {
        const response = await api.get('/api/materials');
        setMaterials(response.data);
      } catch (error) {
        console.error('Failed to fetch materials:', error);
        setLoadError(error.response?.data?.error || 'Could not load listings. Please try again later.');
        toast({
          title: 'Could not load listings',
          description: error.response?.data?.error || 'Please try again later.',
          variant: 'destructive',
        });
      } finally {
        setLoading(false);
      }
    };
    fetchMaterials();
  }, []);

  const filteredMaterials = materials.filter((material) => {
    const matchesStream = selectedStream === 'All' || material.stream === selectedStream;
    const query = searchQuery.toLowerCase();
    const matchesSearch = [material.name, material.author, material.category]
      .filter(Boolean)
      .some((value) => value.toLowerCase().includes(query));
    return matchesStream && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 via-blue-50 to-emerald-50">
      {/* Navbar */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className="bg-white/70 backdrop-blur-md border-b border-teal-100 sticky top-0 z-50"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate('/dashboard')}>
            <BookOpen className="w-8 h-8 text-teal-600" />
            <span className="text-2xl font-bold bg-gradient-to-r from-teal-600 to-blue-600 bg-clip-text text-transparent">
              BookXchange
            </span>
          </div>

          <div className="flex items-center gap-4">
            <Button
              onClick={() => navigate('/add-material')}
              className="bg-gradient-to-r from-teal-600 to-blue-600 hover:from-teal-700 hover:to-blue-700 text-white"
            >
              Add Material
            </Button>
            <div className="relative group">
              <Avatar className="cursor-pointer" onClick={() => navigate('/profile')}>
                <AvatarFallback className="bg-gradient-to-br from-teal-500 to-blue-500 text-white">
                  {user?.avatar}
                </AvatarFallback>
              </Avatar>
              <div className="absolute right-0 top-12 bg-white rounded-lg shadow-xl border border-gray-100 py-2 w-48 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
                <button
                  onClick={() => navigate('/profile')}
                  className="w-full px-4 py-2 text-left hover:bg-gray-50 flex items-center gap-2 text-gray-700"
                >
                  <User className="w-4 h-4" />
                  Profile
                </button>
                <button
                  onClick={() => {
                    logout();
                    navigate('/login');
                  }}
                  className="w-full px-4 py-2 text-left hover:bg-gray-50 flex items-center gap-2 text-red-600"
                >
                  <LogOut className="w-4 h-4" />
                  Logout
                </button>
              </div>
            </div>
          </div>
        </div>
      </motion.nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="relative max-w-2xl mx-auto">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <Input
              placeholder="Search for books and materials..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-12 h-14 text-lg border-gray-200 focus:border-teal-500 focus:ring-teal-500 bg-white shadow-lg"
            />
          </div>
        </motion.div>

        {/* Stream Filter Chips */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-8 flex flex-wrap gap-3 justify-center"
        >
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Badge
              onClick={() => setSelectedStream('All')}
              className={`px-6 py-2 text-sm cursor-pointer transition-all ${
                selectedStream === 'All'
                  ? 'bg-gradient-to-r from-teal-600 to-blue-600 text-white'
                  : 'bg-white text-gray-700 hover:bg-gray-100'
              }`}
            >
              All
            </Badge>
          </motion.div>
          {streams.map((stream) => (
            <motion.div key={stream} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Badge
                onClick={() => setSelectedStream(stream)}
                className={`px-6 py-2 text-sm cursor-pointer transition-all ${
                  selectedStream === stream
                    ? 'bg-gradient-to-r from-teal-600 to-blue-600 text-white'
                    : 'bg-white text-gray-700 hover:bg-gray-100'
                }`}
              >
                {stream}
              </Badge>
            </motion.div>
          ))}
        </motion.div>

        {/* Materials Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
        >
          {!loading && !loadError && filteredMaterials.map((material, index) => (
            <MaterialCard key={material._id || index} material={material} index={index} />
          ))}
        </motion.div>

        {loading && <p className="text-center py-12 text-gray-500">Loading listings...</p>}
        {!loading && loadError && (
          <p role="alert" className="text-center py-12 text-red-600">{loadError}</p>
        )}
        {!loading && !loadError && filteredMaterials.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <BookOpen className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-xl text-gray-500">No materials found</p>
            <p className="text-gray-400 mt-2">Try adjusting your filters or search query</p>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
