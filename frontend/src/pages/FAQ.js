import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../components/ui/accordion';
import { Badge } from '../components/ui/badge';
import { AlertTriangle, Brain, Users, Database, Cpu, Shield, HelpCircle } from 'lucide-react';

const FAQ = () => {
  const faqs = [
    {
      id: "purpose",
      question: "What is the purpose of this AI framework?",
      answer: "Our framework assists healthcare professionals in accurate, stage-wise detection of Alzheimer's disease using brain MRI scans. It combines VGG16 deep learning with Grey Wolf Optimizer to classify four stages: Non-Demented, Very Mild, Mild, and Moderate Demented with 99%+ accuracy. The system provides valuable diagnostic support to enhance clinical decision-making.",
      category: "General",
      icon: <Brain className="h-4 w-4" />
    },
    {
      id: "replace-doctors",
      question: "Can this model replace doctors and medical professionals?",
      answer: "Absolutely not. This AI framework is designed as a diagnostic support tool to assist healthcare professionals, not replace them. Medical diagnosis requires comprehensive patient evaluation, clinical expertise, medical history analysis, and multiple diagnostic approaches that only qualified healthcare professionals can provide. Our system serves as an additional tool to help doctors make more informed decisions.",
      category: "Medical",
      icon: <Users className="h-4 w-4" />
    },
    {
      id: "accuracy",
      question: "How accurate is the AI model?",
      answer: "Our VGG16 + Grey Wolf Optimizer framework demonstrates 99%+ accuracy in testing on our dataset. However, accuracy can vary based on image quality, patient population, and other factors. The high accuracy is achieved through advanced feature extraction using VGG16 architecture and optimized feature selection via Grey Wolf Optimizer, combined with comprehensive training on diverse medical imaging data.",
      category: "Technical",
      icon: <Cpu className="h-4 w-4" />
    },
    {
      id: "dataset",
      question: "What dataset is used for training the model?",
      answer: "Our model was trained using comprehensive datasets of brain MRI scans representing different stages of Alzheimer's disease. The dataset includes images from Non-Demented, Very Mild Demented, Mild Demented, and Moderate Demented cases. We implemented advanced preprocessing techniques, data augmentation strategies, and handled dataset imbalancing issues to ensure robust model performance with rigorous validation processes.",
      category: "Technical",
      icon: <Database className="h-4 w-4" />
    },
    {
      id: "healthcare-impact",
      question: "How can this technology help in real-world healthcare?",
      answer: "This framework enables early detection when interventions are most effective, provides consistent objective assessments, supports healthcare providers in underserved areas through telemedicine, accelerates diagnosis processes, assists in monitoring disease progression, and supports research efforts. The system integrates with existing healthcare workflows and imaging systems for seamless adoption.",
      category: "Healthcare",
      icon: <Shield className="h-4 w-4" />
    },
    {
      id: "clinical-ready",
      question: "Is this system ready for clinical use?",
      answer: "Currently, this system is developed for educational and research purposes. While it shows excellent performance in testing, clinical deployment requires extensive validation across diverse patient populations, regulatory approval, integration testing with hospital systems, and compliance with medical device standards. We are working towards these goals for future clinical applications.",
      category: "Medical",
      icon: <Users className="h-4 w-4" />
    },
    {
      id: "limitations",
      question: "What are the limitations of the current system?",
      answer: "Key limitations include: requirement for high-quality MRI scans, potential variation across different populations and imaging equipment, current educational/research-only status, need for validation across diverse healthcare settings, cannot replace comprehensive clinical evaluation, and requires continuous monitoring and updates to maintain performance standards.",
      category: "Technical",
      icon: <Cpu className="h-4 w-4" />
    },
    {
      id: "future-plans",
      question: "What are the future development plans?",
      answer: "Our roadmap includes expanding datasets with diverse patient populations, integrating additional imaging modalities (PET, CT scans), developing real-time processing capabilities, creating user-friendly clinical interfaces, implementing federated learning for privacy-preserving improvements, collaborating with medical institutions for validation studies, and exploring EHR system integration.",
      category: "Technical",
      icon: <Database className="h-4 w-4" />
    }
  ];

  const getCategoryColor = (category) => {
    switch (category) {
      case "General": return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300";
      case "Medical": return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300";
      case "Technical": return "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300";
      case "Healthcare": return "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-300";
      default: return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300";
    }
  };

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 mb-4">
            <HelpCircle className="h-8 w-8 text-blue-600 dark:text-blue-400" />
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white">
              Frequently Asked Questions
            </h1>
          </div>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Find answers to common questions about our AI-powered Alzheimer's detection framework, 
            its capabilities, limitations, and real-world applications in healthcare.
          </p>
        </div>

        {/* Medical Disclaimer */}
        <Card className="mb-12 border-amber-200 dark:border-amber-800 bg-amber-50 dark:bg-amber-900/10">
          <CardContent className="pt-6">
            <div className="flex items-start space-x-3">
              <AlertTriangle className="h-6 w-6 text-amber-600 dark:text-amber-400 mt-0.5 flex-shrink-0" />
              <div className="space-y-2">
                <h3 className="font-bold text-amber-800 dark:text-amber-300 text-lg">
                  ⚠️ Important Medical Disclaimer
                </h3>
                <p className="text-amber-700 dark:text-amber-400 leading-relaxed">
                  This system is for educational and research purposes only. It is not intended for clinical diagnosis 
                  or treatment decisions. Always consult qualified healthcare professionals for medical advice, 
                  diagnosis, and treatment. Never rely solely on AI systems for medical decisions.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* FAQ Accordion */}
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">Questions & Answers</CardTitle>
            <CardDescription>
              Click on any question below to expand and read the detailed answer
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Accordion type="single" collapsible className="w-full">
              {faqs.map((faq) => (
                <AccordionItem key={faq.id} value={faq.id}>
                  <AccordionTrigger className="text-left hover:no-underline">
                    <div className="flex items-center space-x-4 w-full">
                      <div className="flex items-center space-x-2 flex-shrink-0">
                        <div className="w-8 h-8 rounded-full bg-gray-100 dark:bg-gray-700 flex items-center justify-center">
                          {faq.icon}
                        </div>
                        <Badge 
                          variant="secondary" 
                          className={`${getCategoryColor(faq.category)} text-xs px-2 py-1`}
                        >
                          {faq.category}
                        </Badge>
                      </div>
                      <span className="font-medium text-base text-gray-900 dark:text-white flex-1 text-left">
                        {faq.question}
                      </span>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent>
                    <div className="pt-4 pl-12 pr-6">
                      <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </CardContent>
        </Card>

        {/* Additional Information */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
          <Card className="bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-gray-800 dark:to-gray-700">
            <CardHeader>
              <CardTitle className="text-xl">Still Have Questions?</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 dark:text-gray-300 mb-4">
                Can't find the answer you're looking for? Our research team is here to help with 
                any additional questions about our methodology, collaboration opportunities, or technical details.
              </p>
              <div className="space-y-2 text-sm">
                <div className="flex items-center space-x-2">
                  <Badge variant="secondary">Email</Badge>
                  <span className="text-blue-600 dark:text-blue-400">ramakrishnaephd7@gmail.com</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Badge variant="secondary">Phone</Badge>
                  <div className="space-y-1">
                    <span className="text-green-600 dark:text-green-400 block">+91 8978459660</span>
                    <span className="text-green-600 dark:text-green-400 block">+91 6309417492</span>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <Badge variant="secondary">Response</Badge>
                  <span className="text-gray-600 dark:text-gray-300">Within 24 hours</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-green-50 to-emerald-50 dark:from-gray-800 dark:to-gray-700">
            <CardHeader>
              <CardTitle className="text-xl">Academic Collaboration</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 dark:text-gray-300 mb-4">
                Interested in academic partnerships or healthcare AI research? 
                We welcome collaboration with institutions and researchers worldwide.
              </p>
              <div className="space-y-1 text-sm text-gray-600 dark:text-gray-300">
                <p>• Medical AI research partnerships</p>
                <p>• Healthcare technology development</p>
                <p>• Clinical validation studies</p>
                <p>• Educational collaborations</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default FAQ;