import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate, useParams } from 'react-router-dom';
import { BookOpen, ArrowLeft, Calendar, ShoppingBag, RefreshCw } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Avatar, AvatarFallback } from '../components/ui/avatar';
import { toast } from '../hooks/use-toast';
import { useAuth } from '../context/AuthContext';
import { getMaterialImageUrl } from '../lib/materials';
import api from '../lib/api';

const ProductDetails = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const { user } = useAuth();
  const [material, setMaterial] = useState(null);
  const [loading, setLoading] = useState(true);
  const [imageFailed, setImageFailed] = useState(false);

  useEffect(() => {
    const fetchMaterial = async () => {
      try {
        setImageFailed(false);
        const response = await api.get(`/api/materials/${id}`);
        setMaterial(response.data);
      } catch (error) {
        console.error('Failed to fetch material:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchMaterial();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-teal-50 via-blue-50 to-emerald-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-xl text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  if (!material) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-teal-50 via-blue-50 to-emerald-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-xl text-gray-600">Material not found</p>
          <Button onClick={() => navigate('/dashboard')} className="mt-4">
            Go to Dashboard
          </Button>
        </div>
      </div>
    );
  }

  const imageUrl = getMaterialImageUrl(material.image);

  const handleContact = async () => {
    if (!user) {
      toast({
        title: 'Error',
        description: 'You must be logged in to contact the seller.',
        variant: 'destructive',
      });
      return;
    }

    if (!material || !material.user) {
      toast({
        title: 'Error',
        description: 'Material or seller information not available.',
        variant: 'destructive',
      });
      return;
    }

    try {
      const response = await api.get(`/api/contact/${id}/gmail-url`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      });

      const { url } = response.data;
      window.open(url, '_blank');

      toast({
        title: 'Opening Gmail',
        description: 'Redirecting to Gmail to contact the seller.',
      });
    } catch (error) {
      console.error('Failed to get Gmail URL:', error);
      toast({
        title: 'Error',
        description: 'Failed to contact seller. Please try again.',
        variant: 'destructive',
      });
    }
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

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid md:grid-cols-2 gap-8"
        >
          {/* Image Section */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white rounded-3xl shadow-xl p-8"
          >
            <div className="w-full h-96 rounded-2xl flex items-center justify-center bg-gray-100 overflow-hidden">
              {imageUrl && !imageFailed ? (
                <img
                  src={imageUrl}
                  alt={`${material.name} book cover`}
                  onError={() => setImageFailed(true)}
                  className="w-full h-full object-contain"
                />
              ) : (
                <BookOpen className="w-32 h-32 text-gray-400" />
              )}
            </div>
            {material.isDemo && (
              <a
                href={`https://openlibrary.org/search?q=${encodeURIComponent(material.name)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 block text-sm text-teal-700 hover:underline"
              >
                Cover image via Open Library
              </a>
            )}
          </motion.div>

          {/* Details Section */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            <div>
              <h1 className="text-4xl font-bold text-gray-900 mb-4">{material.name}</h1>
              {material.author && <p className="text-lg text-gray-600 mb-4">{material.author}</p>}
              <div className="flex flex-wrap gap-2 mb-4">
                {material.category && (
                  <Badge className="bg-gradient-to-r from-teal-500 to-blue-500 text-white px-3 py-1">
                    {material.category}
                  </Badge>
                )}
                <Badge className="bg-gradient-to-r from-teal-500 to-blue-500 text-white px-3 py-1">
                  {material.stream}
                </Badge>
                <Badge variant="outline" className="px-3 py-1">
                  Semester {material.semester}
                </Badge>
                <Badge variant="outline" className="px-3 py-1">
                  {material.condition}
                </Badge>
              </div>

              {material.type === 'sell' ? (
                <div className="flex items-center gap-2 mb-6">
                  <ShoppingBag className="w-6 h-6 text-teal-600" />
                  <span className="text-3xl font-bold text-gray-900">₹{material.price}</span>
                </div>
              ) : (
                <div className="flex items-center gap-2 mb-6">
                  <RefreshCw className="w-6 h-6 text-blue-600" />
                  <span className="text-2xl font-bold text-gray-900">For Exchange</span>
                </div>
              )}
            </div>

            <div className="bg-white/80 backdrop-blur-xl rounded-2xl p-6 border border-gray-100">
              <h3 className="font-semibold text-lg text-gray-900 mb-3">Description</h3>
              <p className="text-gray-600 leading-relaxed">{material.description}</p>
            </div>

            <div className="bg-white/80 backdrop-blur-xl rounded-2xl p-6 border border-gray-100">
              <h3 className="font-semibold text-lg text-gray-900 mb-4">Seller Information</h3>
              <div className="flex items-center gap-4">
                <Avatar className="w-16 h-16">
                  <AvatarFallback className="bg-gradient-to-br from-teal-500 to-blue-500 text-white text-xl">
                    {material.user && material.user.username && typeof material.user.username === 'string' && material.user.username.trim() ? material.user.username.split(' ').map(n => n[0]).join('').toUpperCase() : 'U'}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-semibold text-gray-900">{material.user?.username || material.demoSellerName || (material.isDemo ? 'Sample listing' : 'Seller')}</p>
                  <p className="text-sm text-gray-600">
                    {material.isDemo
                      ? material.demoSellerEmail || 'Demo data'
                      : 'Use Contact Seller to get in touch'}
                  </p>
                </div>
              </div>
              <div className="mt-4 flex items-center gap-2 text-sm text-gray-600">
                <Calendar className="w-4 h-4" />
                <span>Posted on {new Date(material.createdAt || material.uploadedAt).toLocaleDateString()}</span>
              </div>
            </div>

            <div className="flex gap-4">
              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="flex-1">
                <Button
                  onClick={handleContact}
                  disabled={material.isDemo}
                  className="w-full h-12 bg-gradient-to-r from-teal-600 to-blue-600 hover:from-teal-700 hover:to-blue-700 text-white font-medium text-lg"
                >
                  {material.isDemo ? 'Sample listing' : 'Contact Seller'}
                </Button>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default ProductDetails;
