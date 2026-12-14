import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { BookOpen, ShoppingBag, RefreshCw } from 'lucide-react';
import { Badge } from './ui/badge';
import { getMaterialImageUrl } from '../lib/materials';

const MaterialCard = ({ material, index }) => {
  const navigate = useNavigate();
  const [imageFailed, setImageFailed] = useState(false);
  const imageUrl = getMaterialImageUrl(material.image);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      whileHover={{ y: -8, scale: 1.02 }}
      onClick={() => navigate(`/material/${material._id}`)}
      className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all cursor-pointer overflow-hidden border border-gray-100 group"
    >
      {/* Image */}
      <div className="h-48 flex items-center justify-center relative overflow-hidden bg-gray-100">
        {imageUrl && !imageFailed ? (
          <img
            src={imageUrl}
            alt={`${material.name} book cover`}
            onError={() => setImageFailed(true)}
            className="w-full h-full object-cover"
          />
        ) : (
          <BookOpen className="w-16 h-16 text-gray-400 group-hover:scale-110 transition-transform" />
        )}
        <div className="absolute top-3 right-3">
          {material.type === 'sell' ? (
            <Badge className="bg-white text-teal-700 shadow-md">
              <ShoppingBag className="w-3 h-3 mr-1" />
              Sell
            </Badge>
          ) : (
            <Badge className="bg-white text-blue-700 shadow-md">
              <RefreshCw className="w-3 h-3 mr-1" />
              Exchange
            </Badge>
          )}
        </div>
        {material.isDemo && (
          <div className="absolute top-3 left-3">
            <Badge className="bg-amber-100 text-amber-800 shadow-md">Sample</Badge>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-5">
        <h3 className="font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-teal-600 transition-colors">
          {material.name}
        </h3>
        {material.author && <p className="text-sm text-gray-600 mb-3">{material.author}</p>}
        <div className="flex items-center gap-2 mb-3">
          {material.category && (
            <Badge variant="outline" className="text-xs">
              {material.category}
            </Badge>
          )}
          <Badge variant="outline" className="text-xs">
            {material.stream}
          </Badge>
          <Badge variant="outline" className="text-xs">
            Sem {material.semester}
          </Badge>
        </div>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs text-gray-500 mb-1">Condition</p>
            <p className="text-sm font-medium text-gray-700">{material.condition}</p>
          </div>
          {material.type === 'sell' && (
            <div className="text-right">
              <p className="text-2xl font-bold text-teal-600">₹{material.price}</p>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default MaterialCard;
