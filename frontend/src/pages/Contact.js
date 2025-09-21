import React, { useState } from 'react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Textarea } from '../components/ui/textarea';
import { Badge } from '../components/ui/badge';
import { Mail, Phone, MapPin, Clock, Users, BookOpen, Send } from 'lucide-react';
import { useToast } from '../hooks/use-toast';

const Contact = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    phoneNumber: '',
    subject: '',
    message: ''
  });
  const { toast } = useToast();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Simulate form submission
    toast({
      title: "Message Sent Successfully!",
      description: "Thank you for your inquiry. We'll respond within 24 hours.",
    });

    // Reset form
    setFormData({
      fullName: '',
      phoneNumber: '',
      subject: '',
      message: ''
    });
  };

  const projectDetails = [
    {
      icon: <Users className="h-5 w-5 text-blue-600 dark:text-blue-400" />,
      title: "Final Year Engineering Project",
      description: "Advanced academic research project by engineering students"
    },
    {
      icon: <BookOpen className="h-5 w-5 text-green-600 dark:text-green-400" />,
      title: "AI & Machine Learning Implementation",
      description: "Cutting-edge implementation of deep learning in healthcare"
    },
    {
      icon: <Users className="h-5 w-5 text-purple-600 dark:text-purple-400" />,
      title: "VGG16 + Grey Wolf Optimizer Framework",
      description: "Novel combination of CNN architecture and optimization algorithm"
    },
    {
      icon: <BookOpen className="h-5 w-5 text-red-600 dark:text-red-400" />,
      title: "Healthcare Technology Research",
      description: "Contributing to advancement of medical AI and diagnostic tools"
    }
  ];

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
            Contact Us
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Have questions about our Alzheimer's detection system? We'd love to hear from you.
            Whether you're interested in academic collaboration, research partnerships, or have 
            questions about our AI framework, we're here to help.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl">Send Us a Message</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="fullName">Full Name *</Label>
                  <Input
                    id="fullName"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="phoneNumber">Phone Number *</Label>
                  <Input
                    id="phoneNumber"
                    name="phoneNumber"
                    value={formData.phoneNumber}
                    onChange={handleChange}
                    placeholder="Enter your phone number"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="subject">Subject *</Label>
                  <Input
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="What is your inquiry about?"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message">Message *</Label>
                  <Textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Please describe your inquiry in detail..."
                    rows={6}
                    required
                  />
                </div>

                <Button type="submit" size="lg" className="w-full">
                  <Send className="h-4 w-4 mr-2" />
                  Send Message
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Contact Information */}
          <div className="space-y-8">
            {/* Get in Touch */}
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl">Get in Touch</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-start space-x-4">
                  <Mail className="h-6 w-6 text-blue-600 dark:text-blue-400 mt-1" />
                  <div className="space-y-1">
                    <h3 className="font-semibold text-gray-900 dark:text-white">Email</h3>
                    <a 
                      href="mailto:ramakrishnaephd7@gmail.com"
                      className="text-blue-600 dark:text-blue-400 hover:underline"
                    >
                      ramakrishnaephd7@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <Phone className="h-6 w-6 text-green-600 dark:text-green-400 mt-1" />
                  <div className="space-y-1">
                    <h3 className="font-semibold text-gray-900 dark:text-white">Phone</h3>
                    <div className="space-y-1">
                      <a 
                        href="tel:+918978459660"
                        className="block text-green-600 dark:text-green-400 hover:underline"
                      >
                        +91 8978459660
                      </a>
                      <a 
                        href="tel:+916309417492"
                        className="block text-green-600 dark:text-green-400 hover:underline"
                      >
                        +91 6309417492
                      </a>
                    </div>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <MapPin className="h-6 w-6 text-red-600 dark:text-red-400 mt-1" />
                  <div className="space-y-1">
                    <h3 className="font-semibold text-gray-900 dark:text-white">Location</h3>
                    <p className="text-gray-600 dark:text-gray-300">
                      Narasaraopeta Engineering College<br />
                      Narasaraopeta
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <Clock className="h-6 w-6 text-purple-600 dark:text-purple-400 mt-1" />
                  <div className="space-y-1">
                    <h3 className="font-semibold text-gray-900 dark:text-white">Response Time</h3>
                    <p className="text-gray-600 dark:text-gray-300">Within 24 hours</p>
                    <Badge variant="secondary" className="mt-2">
                      Academic Hours: 9 AM - 5 PM IST
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Academic Project Details */}
            <Card className="bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-gray-800 dark:to-gray-700">
              <CardHeader>
                <CardTitle className="text-xl">Academic Project Details</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {projectDetails.map((detail, index) => (
                    <div key={index} className="flex items-start space-x-3">
                      {detail.icon}
                      <div className="space-y-1">
                        <h4 className="font-medium text-gray-900 dark:text-white text-sm">
                          {detail.title}
                        </h4>
                        <p className="text-gray-600 dark:text-gray-300 text-sm">
                          {detail.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-600">
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-3">
                    Academic Collaboration Welcome
                  </h4>
                  <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
                    We welcome collaboration opportunities with research institutions, 
                    healthcare organizations, and fellow researchers interested in 
                    advancing AI applications in medical diagnostics.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Quick Stats */}
            <Card>
              <CardContent className="pt-6">
                <div className="grid grid-cols-2 gap-4 text-center">
                  <div className="space-y-2">
                    <div className="text-3xl font-bold text-blue-600 dark:text-blue-400">99%+</div>
                    <div className="text-sm text-gray-600 dark:text-gray-300">Accuracy Rate</div>
                  </div>
                  <div className="space-y-2">
                    <div className="text-3xl font-bold text-green-600 dark:text-green-400">4</div>
                    <div className="text-sm text-gray-600 dark:text-gray-300">Classification Stages</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;