import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { BookOpen, ArrowRight, RefreshCw, ShoppingCart, Sparkles } from 'lucide-react';
import { Button } from '../components/ui/button';

const Landing = () => {
  const navigate = useNavigate();

  const features = [
    {
      icon: ShoppingCart,
      title: 'Buy Books',
      description: 'Find affordable textbooks from seniors',
      color: 'from-teal-500 to-emerald-500'
    },
    {
      icon: RefreshCw,
      title: 'Sell & Exchange',
      description: 'Sell your old books or exchange with peers',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: Sparkles,
      title: 'Stream-Wise',
      description: 'Filter by your academic stream',
      color: 'from-green-500 to-teal-500'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 via-blue-50 to-emerald-50">
      {/* Navbar */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className="bg-white/70 backdrop-blur-md border-b border-teal-100 sticky top-0 z-50"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <BookOpen className="w-8 h-8 text-teal-600" />
            <span className="text-2xl font-bold bg-gradient-to-r from-teal-600 to-blue-600 bg-clip-text text-transparent">
              BookXchange
            </span>
          </div>
          <Button
            onClick={() => navigate('/login')}
            variant="outline"
            className="border-teal-600 text-teal-600 hover:bg-teal-50"
          >
            Login
          </Button>
        </div>
      </motion.nav>

      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight mb-6">
              Exchange Books,
              <span className="bg-gradient-to-r from-teal-600 to-blue-600 bg-clip-text text-transparent">
                {' '}Share Knowledge
              </span>
            </h1>
            <p className="text-xl text-gray-600 mb-8">
              Connect with seniors and juniors. Buy, sell, and exchange academic materials seamlessly.
            </p>
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button
                onClick={() => navigate('/signup')}
                size="lg"
                className="bg-gradient-to-r from-teal-600 to-blue-600 hover:from-teal-700 hover:to-blue-700 text-white px-8 py-6 text-lg group"
              >
                Get Started
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </motion.div>
          </motion.div>

          {/* Animated Illustration */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative w-full h-96 bg-gradient-to-br from-teal-100 to-blue-100 rounded-3xl p-8 shadow-2xl">
              <motion.div
                animate={{ y: [0, -20, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute top-8 left-8 w-32 h-40 bg-white rounded-lg shadow-lg p-4 border-2 border-teal-200"
              >
                <div className="w-full h-24 bg-gradient-to-br from-teal-400 to-blue-400 rounded mb-2" />
                <div className="h-2 bg-gray-200 rounded mb-1" />
                <div className="h-2 bg-gray-200 rounded w-3/4" />
              </motion.div>

              <motion.div
                animate={{ y: [0, 20, 0] }}
                transition={{ duration: 3, repeat: Infinity, delay: 0.5 }}
                className="absolute top-32 right-12 w-32 h-40 bg-white rounded-lg shadow-lg p-4 border-2 border-blue-200"
              >
                <div className="w-full h-24 bg-gradient-to-br from-blue-400 to-emerald-400 rounded mb-2" />
                <div className="h-2 bg-gray-200 rounded mb-1" />
                <div className="h-2 bg-gray-200 rounded w-3/4" />
              </motion.div>

              <motion.div
                animate={{ rotate: [0, 5, -5, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute bottom-8 left-1/4 w-32 h-40 bg-white rounded-lg shadow-lg p-4 border-2 border-emerald-200"
              >
                <div className="w-full h-24 bg-gradient-to-br from-emerald-400 to-teal-400 rounded mb-2" />
                <div className="h-2 bg-gray-200 rounded mb-1" />
                <div className="h-2 bg-gray-200 rounded w-3/4" />
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Features Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-32"
        >
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-16">
            Why Choose BookXchange?
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 * index }}
                whileHover={{ y: -10 }}
                className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100 hover:shadow-2xl transition-all duration-300"
              >
                <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-6`}>
                  <feature.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Landing;
