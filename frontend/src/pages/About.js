import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Brain, Target, Layers, Cpu, Activity, CheckCircle } from 'lucide-react';

const About = () => {
  const workflowSteps = [
    {
      icon: <Brain className="h-6 w-6 text-blue-600 dark:text-blue-400" />,
      title: "MRI Image Input",
      description: "High-resolution brain MRI scans are fed into the system for analysis"
    },
    {
      icon: <Layers className="h-6 w-6 text-green-600 dark:text-green-400" />,
      title: "VGG16 Feature Extraction",
      description: "Deep convolutional neural network extracts complex features from brain images"
    },
    {
      icon: <Target className="h-6 w-6 text-yellow-600 dark:text-yellow-400" />,
      title: "Grey Wolf Optimization",
      description: "Advanced algorithm selects the most relevant features for classification"
    },
    {
      icon: <Cpu className="h-6 w-6 text-purple-600 dark:text-purple-400" />,
      title: "Custom CNN Classification",
      description: "Optimized neural network performs multi-class stage prediction"
    },
    {
      icon: <Activity className="h-6 w-6 text-red-600 dark:text-red-400" />,
      title: "Stage Classification",
      description: "System outputs precise Alzheimer's stage: Non-Demented, Very Mild, Mild, or Moderate"
    }
  ];

  const advantages = [
    "High accuracy and interpretability for clinical decision-making",
    "Optimized feature selection reduces overfitting and computational overhead",
    "Scalable solution suitable for healthcare AI infrastructure",
    "Robust handling of imbalanced medical datasets",
    "Real-time processing capabilities for clinical environments",
    "Comprehensive validation on diverse patient populations"
  ];

  const useCases = [
    {
      title: "Telemedicine Platforms",
      description: "Remote diagnostic support for healthcare providers in underserved areas"
    },
    {
      title: "Hospital Diagnostic Centers",
      description: "Enhanced workflow efficiency and diagnostic accuracy in clinical settings"
    },
    {
      title: "Academic Research",
      description: "Supporting neurological research and advancing Alzheimer's understanding"
    },
    {
      title: "Healthcare AI Integration",
      description: "Seamless integration with existing medical imaging systems and workflows"
    }
  ];

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
            About Our Framework
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-4xl mx-auto leading-relaxed">
            Our AI-powered Alzheimer's detection system combines cutting-edge deep learning with 
            advanced optimization techniques to provide clinicians with reliable, stage-wise 
            diagnostic support for better patient outcomes.
          </p>
        </div>

        {/* Purpose Section */}
        <Card className="mb-12">
          <CardHeader>
            <CardTitle className="text-2xl">Purpose of Framework</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
              The primary purpose of our framework is to assist healthcare professionals in the accurate, 
              stage-wise detection and classification of Alzheimer's disease using advanced machine learning 
              techniques. By analyzing MRI brain scans, our system provides valuable diagnostic support that 
              can enhance clinical decision-making and improve patient care outcomes.
            </p>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
              This framework addresses the critical need for early and accurate Alzheimer's detection, 
              which is essential for timely intervention, treatment planning, and patient monitoring throughout 
              the disease progression.
            </p>
          </CardContent>
        </Card>

        {/* Why It's Useful Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl">Why It Is Useful</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                <li className="flex items-start space-x-3">
                  <CheckCircle className="h-5 w-5 text-green-600 dark:text-green-400 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700 dark:text-gray-300">
                    <strong>Early Diagnosis:</strong> Enables detection of Alzheimer's in early stages when interventions are most effective
                  </span>
                </li>
                <li className="flex items-start space-x-3">
                  <CheckCircle className="h-5 w-5 text-green-600 dark:text-green-400 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700 dark:text-gray-300">
                    <strong>Better Monitoring:</strong> Provides consistent, objective assessment of disease progression
                  </span>
                </li>
                <li className="flex items-start space-x-3">
                  <CheckCircle className="h-5 w-5 text-green-600 dark:text-green-400 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700 dark:text-gray-300">
                    <strong>Clinical Decision Support:</strong> Assists doctors with evidence-based diagnostic insights
                  </span>
                </li>
                <li className="flex items-start space-x-3">
                  <CheckCircle className="h-5 w-5 text-green-600 dark:text-green-400 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700 dark:text-gray-300">
                    <strong>Scalable Solutions:</strong> Can be deployed across multiple healthcare facilities
                  </span>
                </li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-2xl">Key Advantages</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {advantages.map((advantage, index) => (
                  <li key={index} className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-blue-600 dark:bg-blue-400 rounded-full mt-2 flex-shrink-0"></div>
                    <span className="text-gray-700 dark:text-gray-300 text-sm">{advantage}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>

        {/* How It Works Section */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8 text-center">
            How It Works
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {workflowSteps.map((step, index) => (
              <Card key={index} className="relative">
                {index < workflowSteps.length - 1 && (
                  <div className="hidden lg:block absolute -right-3 top-1/2 transform -translate-y-1/2 w-6 h-0.5 bg-gray-300 dark:bg-gray-600 z-10"></div>
                )}
                <CardHeader className="text-center">
                  <div className="mx-auto w-12 h-12 bg-gray-50 dark:bg-gray-700 rounded-lg flex items-center justify-center mb-4">
                    {step.icon}
                  </div>
                  <div className="text-sm text-blue-600 dark:text-blue-400 font-medium mb-2">
                    Step {index + 1}
                  </div>
                  <CardTitle className="text-lg">{step.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-center">
                    {step.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Real-world Use Cases */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8 text-center">
            Real-world Use Cases
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {useCases.map((useCase, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow duration-300">
                <CardHeader>
                  <CardTitle className="text-xl">{useCase.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">
                    {useCase.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Technical Specifications */}
        <Card className="bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-gray-800 dark:to-gray-700">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl">Technical Specifications</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
              <div className="space-y-2">
                <div className="text-3xl font-bold text-blue-600 dark:text-blue-400">VGG16</div>
                <div className="text-gray-600 dark:text-gray-300">Deep Learning Architecture</div>
              </div>
              <div className="space-y-2">
                <div className="text-3xl font-bold text-green-600 dark:text-green-400">GWO</div>
                <div className="text-gray-600 dark:text-gray-300">Grey Wolf Optimizer</div>
              </div>
              <div className="space-y-2">
                <div className="text-3xl font-bold text-purple-600 dark:text-purple-400">4-Class</div>
                <div className="text-gray-600 dark:text-gray-300">Stage Classification</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default About;