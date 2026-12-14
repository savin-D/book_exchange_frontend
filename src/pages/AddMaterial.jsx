import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { BookOpen, ArrowLeft } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Textarea } from '../components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { RadioGroup, RadioGroupItem } from '../components/ui/radio-group';
import { toast } from '../hooks/use-toast';
import { streams, semesters, conditions } from '../data/mock';
import api from '../lib/api';

const AddMaterial = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: '',
    stream: '',
    semester: '',
    condition: '',
    description: '',
    type: 'sell',
    price: '',
    image: null
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSelectChange = (name, value) => {
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    const image = e.target.files[0];
    const allowedTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];

    if (image && (!allowedTypes.includes(image.type) || image.size > 5 * 1024 * 1024)) {
      setFormData(prev => ({ ...prev, image: null }));
      toast({
        title: 'Invalid image',
        description: 'Choose a JPG, PNG, WebP, or GIF image under 5 MB.',
        variant: 'destructive',
      });
      e.target.value = '';
      return;
    }

    setFormData(prev => ({ ...prev, image }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const price = Number(formData.price);
    if (!formData.title.trim() || !formData.stream || !formData.semester || !formData.condition) {
      toast({
        title: 'Missing details',
        description: 'Please complete all required fields.',
        variant: 'destructive',
      });
      return;
    }
    if (formData.type === 'sell' && (
      !formData.price.trim()
      || !Number.isFinite(price)
      || price < 0
    )) {
      toast({
        title: 'Invalid price',
        description: 'Enter a valid non-negative price.',
        variant: 'destructive',
      });
      return;
    }

    try {
      const formDataToSend = new FormData();
      formDataToSend.append('name', formData.title.trim());
      formDataToSend.append('description', formData.description);
      if (formData.type === 'sell') formDataToSend.append('price', String(price));
      formDataToSend.append('stream', formData.stream);
      formDataToSend.append('semester', formData.semester);
      formDataToSend.append('condition', formData.condition);
      formDataToSend.append('type', formData.type);
      if (formData.image) formDataToSend.append('image', formData.image);

      await api.post('/api/materials', formDataToSend);
      toast({
        title: 'Material added',
        description: 'Your listing is now available.',
      });
      navigate('/dashboard');
    } catch (error) {
      toast({
        title: 'Could not add material',
        description: error.response?.data?.error || error.message || 'Please try again.',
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

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl p-8 border border-white"
        >
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Add New Material</h1>
          <p className="text-gray-600 mb-8">Share your books and study materials with others</p>

          <form onSubmit={handleSubmit} className="space-y-6" encType="multipart/form-data">
            <div className="space-y-2">
              <Label htmlFor="title">Title</Label>
              <Input
                id="title"
                name="title"
                placeholder="e.g., Data Structures and Algorithms"
                value={formData.title}
                onChange={handleChange}
                required
                className="h-11"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Stream</Label>
                <Select value={formData.stream} onValueChange={(value) => handleSelectChange('stream', value)}>
                  <SelectTrigger className="h-11">
                    <SelectValue placeholder="Select stream" />
                  </SelectTrigger>
                  <SelectContent>
                    {streams.map((stream) => (
                      <SelectItem key={stream} value={stream}>{stream}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Semester</Label>
                <Select value={formData.semester} onValueChange={(value) => handleSelectChange('semester', value)}>
                  <SelectTrigger className="h-11">
                    <SelectValue placeholder="Select semester" />
                  </SelectTrigger>
                  <SelectContent>
                    {semesters.map((sem) => (
                      <SelectItem key={sem} value={String(sem)}>Semester {sem}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label>Condition</Label>
              <Select value={formData.condition} onValueChange={(value) => handleSelectChange('condition', value)}>
                <SelectTrigger className="h-11">
                  <SelectValue placeholder="Select condition" />
                </SelectTrigger>
                <SelectContent>
                  {conditions.map((cond) => (
                    <SelectItem key={cond} value={cond}>{cond}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Type</Label>
              <RadioGroup value={formData.type} onValueChange={(value) => handleSelectChange('type', value)} className="flex gap-4">
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="sell" id="sell" />
                  <Label htmlFor="sell" className="cursor-pointer">Sell</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="exchange" id="exchange" />
                  <Label htmlFor="exchange" className="cursor-pointer">Exchange</Label>
                </div>
              </RadioGroup>
            </div>

            {formData.type === 'sell' && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                className="space-y-2"
              >
                <Label htmlFor="price">Price (₹)</Label>
                <Input
                  id="price"
                  name="price"
                  type="number"
                  min="0"
                  step="0.01"
                  placeholder="Enter price"
                  value={formData.price}
                  onChange={handleChange}
                  required={formData.type === 'sell'}
                  className="h-11"
                />
              </motion.div>
            )}

            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                name="description"
                placeholder="Describe the condition, include any notes or highlights..."
                value={formData.description}
                onChange={handleChange}
                rows={4}
                className="resize-none"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="image">Upload Image</Label>
              <input
                id="image"
                name="image"
                type="file"
                accept="image/jpeg,image/png,image/webp,image/gif"
                onChange={handleFileChange}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
              />
              <p className="text-sm text-gray-400">PNG, JPG up to 5MB</p>
            </div>

            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
              <Button
                type="submit"
                className="w-full h-12 bg-gradient-to-r from-teal-600 to-blue-600 hover:from-teal-700 hover:to-blue-700 text-white font-medium text-lg"
              >
                Add Material
              </Button>
            </motion.div>
          </form>
        </motion.div>
      </div>
    </div>
  );
};

export default AddMaterial;
