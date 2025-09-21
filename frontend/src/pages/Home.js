import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Brain, Target, Zap, Shield, Users, Award } from 'lucide-react';

const Home = () => {
  const features = [
    {
      icon: <Brain className="h-8 w-8 text-blue-600 dark:text-blue-400" />,
      title: "VGG16-based Deep Learning",
      description: "Advanced convolutional neural network architecture for precise feature extraction from MRI scans."
    },
    {
      icon: <Target className="h-8 w-8 text-green-600 dark:text-green-400" />,
      title: "Grey Wolf Optimizer",
      description: "Intelligent feature selection algorithm that optimizes model performance and reduces computational complexity."
    },
    {
      icon: <Zap className="h-8 w-8 text-yellow-600 dark:text-yellow-400" />,
      title: "Multi-class Classification",
      description: "Distinguishes between Non-Demented, Very Mild, Mild, and Moderate Demented stages with high precision."
    },
    {
      icon: <Award className="h-8 w-8 text-purple-600 dark:text-purple-400" />,
      title: "99%+ Accuracy",
      description: "Exceptional performance validated on comprehensive datasets with robust testing methodologies."
    },
    {
      icon: <Shield className="h-8 w-8 text-red-600 dark:text-red-400" />,
      title: "Imbalanced Dataset Handling",
      description: "Advanced techniques to manage real-world data challenges and ensure reliable predictions."
    },
    {
      icon: <Users className="h-8 w-8 text-indigo-600 dark:text-indigo-400" />,
      title: "Clinical Decision Support",
      description: "Assists healthcare professionals in making informed diagnostic decisions for better patient outcomes."
    }
  ];

  const applications = [
    "Hospital diagnostic centers",
    "Telemedicine platforms",
    "Early clinical screening",
    "Research institutions",
    "Healthcare AI systems"
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-b from-blue-50 to-white dark:from-gray-900 dark:to-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center space-y-8">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 dark:text-white leading-tight">
              Decoding Dementia
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 max-w-4xl mx-auto">
              Multi-class Alzheimer's stage classification using VGG16 and Grey Wolf Optimization
            </p>
            <p className="text-lg text-gray-700 dark:text-gray-400 max-w-3xl mx-auto">
              Advanced AI-powered framework for early Alzheimer's detection, empowering healthcare 
              professionals with precise diagnostic support through cutting-edge deep learning technology.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mt-8">
              <Button asChild size="lg" className="px-8 py-3">
                <Link to="/about">Learn More</Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="px-8 py-3">
                <Link to="/prediction">Try Prediction</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Key Features Section */}
      <div className="py-16 bg-white dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Key Features
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Comprehensive AI framework designed for accurate and reliable Alzheimer's detection
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow duration-300">
                <CardHeader className="space-y-4">
                  <div className="flex items-center justify-center w-16 h-16 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    {feature.icon}
                  </div>
                  <CardTitle className="text-xl">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base leading-relaxed">
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>

      {/* Real-World Applications Section */}
      <div className="py-16 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">
                Real-World Applications
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
                Our AI framework is designed to integrate seamlessly into existing healthcare 
                workflows, providing valuable diagnostic support across various medical settings.
              </p>
              
              <ul className="space-y-3">
                {applications.map((app, index) => (
                  <li key={index} className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-blue-600 dark:bg-blue-400 rounded-full"></div>
                    <span className="text-gray-700 dark:text-gray-300">{app}</span>
                  </li>
                ))}
              </ul>
            </div>

            <Card className="bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-gray-800 dark:to-gray-700 border-none">
              <CardHeader>
                <CardTitle className="text-2xl text-center">Why Choose Our Framework?</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-center space-y-2">
                  <div className="text-4xl font-bold text-blue-600 dark:text-blue-400">99%+</div>
                  <div className="text-gray-600 dark:text-gray-300">Accuracy Rate</div>
                </div>
                <div className="grid grid-cols-2 gap-4 text-center">
                  <div className="space-y-1">
                    <div className="text-2xl font-bold text-green-600 dark:text-green-400">4</div>
                    <div className="text-sm text-gray-600 dark:text-gray-300">Classification Stages</div>
                  </div>
                  <div className="space-y-1">
                    <div className="text-2xl font-bold text-purple-600 dark:text-purple-400">Fast</div>
                    <div className="text-sm text-gray-600 dark:text-gray-300">Processing Time</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="py-16 bg-white dark:bg-gray-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">
            Ready to Explore Our AI Framework?
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            Discover how our advanced deep learning system can enhance diagnostic capabilities 
            and support better patient outcomes.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="px-8 py-3">
              <Link to="/about">Learn More</Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="px-8 py-3">
              <Link to="/creators">Meet the Team</Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;