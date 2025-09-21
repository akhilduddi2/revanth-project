import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { User, Mail, Briefcase } from 'lucide-react';

const Creators = () => {
  const creators = [
    {
      name: "Rama Krishna Eluri",
      role: "Project Lead & Researcher",
      description: "Leading the research direction and overall project coordination. Specializes in deep learning applications for medical imaging and AI-driven healthcare solutions.",
      email: "ramakrishnaephd7@gmail.com",
      specialization: "Deep Learning & Medical AI"
    },
    {
      name: "Garikapati Revanth Sai",
      role: "Data Scientist & Developer",
      description: "Expert in data preprocessing, model development, and algorithm implementation. Focuses on optimizing machine learning pipelines for medical data analysis.",
      specialization: "Data Science & ML Engineering"
    },
    {
      name: "Karthik Mallala",
      role: "AI Model Training & Evaluation",
      description: "Responsible for neural network architecture design, model training optimization, and performance evaluation. Specializes in computer vision and CNN implementations.",
      specialization: "Neural Networks & Computer Vision"
    },
    {
      name: "Karlakunta Adithya",
      role: "Optimization & Testing",
      description: "Leads the implementation of Grey Wolf Optimizer and system performance optimization. Ensures robust testing and validation of the AI framework.",
      specialization: "Algorithm Optimization & Testing"
    },
    {
      name: "Challa Jaswanth Reddy",
      role: "Data Preprocessing & Validation",
      description: "Manages medical image preprocessing pipelines, data augmentation strategies, and validation protocols. Ensures data quality and integrity throughout the project.",
      specialization: "Medical Image Processing"
    },
    {
      name: "Renuka Devi Sinduvala Mallesh",
      role: "Academic Supervisor & Guidance",
      description: "Provides academic oversight, research methodology guidance, and ensures alignment with healthcare standards. Supervises the overall research framework and outcomes.",
      specialization: "Healthcare AI Research"
    }
  ];

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
            Meet Our Team
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
            The brilliant minds behind our AI-powered Alzheimer's detection framework. 
            A dedicated team of researchers, developers, and healthcare AI specialists 
            committed to advancing medical technology for better patient outcomes.
          </p>
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {creators.map((creator, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow duration-300 group">
              <CardHeader className="space-y-4">
                <div className="flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-100 to-indigo-100 dark:from-gray-700 dark:to-gray-600 rounded-full mx-auto group-hover:scale-110 transition-transform duration-300">
                  <User className="h-8 w-8 text-blue-600 dark:text-blue-400" />
                </div>
                <div className="text-center">
                  <CardTitle className="text-xl mb-2">{creator.name}</CardTitle>
                  <Badge variant="secondary" className="mb-3">
                    {creator.role}
                  </Badge>
                </div>
              </CardHeader>
              
              <CardContent className="space-y-4">
                <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
                  {creator.description}
                </p>
                
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <Briefcase className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      {creator.specialization}
                    </span>
                  </div>
                  
                  {creator.email && (
                    <div className="flex items-center space-x-2">
                      <Mail className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                      <a 
                        href={`mailto:${creator.email}`}
                        className="text-sm text-blue-600 dark:text-blue-400 hover:underline"
                      >
                        {creator.email}
                      </a>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Project Information */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          <Card className="bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-gray-800 dark:to-gray-700">
            <CardHeader>
              <CardTitle className="text-2xl">Project Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <h4 className="font-semibold text-gray-900 dark:text-white">Institution</h4>
                <p className="text-gray-600 dark:text-gray-300">Narasaraopeta Engineering College, Narasaraopeta</p>
              </div>
              <div className="space-y-2">
                <h4 className="font-semibold text-gray-900 dark:text-white">Project Type</h4>
                <p className="text-gray-600 dark:text-gray-300">Final Year Engineering Project</p>
              </div>
              <div className="space-y-2">
                <h4 className="font-semibold text-gray-900 dark:text-white">Focus Area</h4>
                <p className="text-gray-600 dark:text-gray-300">AI & Machine Learning in Healthcare</p>
              </div>
              <div className="space-y-2">
                <h4 className="font-semibold text-gray-900 dark:text-white">Technology Stack</h4>
                <p className="text-gray-600 dark:text-gray-300">VGG16 + Grey Wolf Optimizer Framework</p>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-green-50 to-emerald-50 dark:from-gray-800 dark:to-gray-700">
            <CardHeader>
              <CardTitle className="text-2xl">Research Focus</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <h4 className="font-semibold text-gray-900 dark:text-white">Healthcare Technology Research</h4>
                <p className="text-gray-600 dark:text-gray-300 text-sm">
                  Advancing the field of medical AI through innovative deep learning approaches
                </p>
              </div>
              <div className="space-y-2">
                <h4 className="font-semibold text-gray-900 dark:text-white">Academic Collaboration</h4>
                <p className="text-gray-600 dark:text-gray-300 text-sm">
                  Open to partnerships with research institutions and healthcare organizations
                </p>
              </div>
              <div className="space-y-2">
                <h4 className="font-semibold text-gray-900 dark:text-white">Future Development</h4>
                <p className="text-gray-600 dark:text-gray-300 text-sm">
                  Continuous improvement and validation for real-world clinical applications
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Contact Section */}
        <Card className="text-center">
          <CardHeader>
            <CardTitle className="text-2xl">Get in Touch</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Interested in our research or looking for collaboration opportunities? 
              We welcome academic partnerships and discussions about healthcare AI applications.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <div className="flex items-center space-x-2">
                <Mail className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                <span className="text-gray-600 dark:text-gray-300">Primary Contact:</span>
                <a 
                  href="mailto:ramakrishnaephd7@gmail.com"
                  className="text-blue-600 dark:text-blue-400 hover:underline font-medium"
                >
                  ramakrishnaephd7@gmail.com
                </a>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Creators;