import React, { useState } from 'react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Progress } from '../components/ui/progress';
import { Badge } from '../components/ui/badge';
import { Upload, Image, Brain, AlertCircle, CheckCircle } from 'lucide-react';

const Prediction = () => {
  const [selectedFile, setSelectedFile] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [showResult, setShowResult] = useState(false);
  const [progress, setProgress] = useState(0);

  // Mock prediction results
  const mockResults = {
    prediction: "Very Mild Demented",
    confidence: 94.2,
    probabilities: {
      "Non-Demented": 3.1,
      "Very Mild Demented": 94.2,
      "Mild Demented": 2.4,
      "Moderate Demented": 0.3
    },
    processingTime: 2.3
  };

  const handleFileSelect = (event) => {
    const file = event.target.files[0];
    if (file && file.type.startsWith('image/')) {
      setSelectedFile(file);
      setShowResult(false);
    }
  };

  const handlePredict = async () => {
    if (!selectedFile) return;
    
    setIsProcessing(true);
    setProgress(0);
    setShowResult(false);

    // Simulate processing with progress updates
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsProcessing(false);
          setShowResult(true);
          return 100;
        }
        return prev + 10;
      });
    }, 200);
  };

  const getResultColor = (prediction) => {
    switch (prediction) {
      case "Non-Demented":
        return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300";
      case "Very Mild Demented":
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300";
      case "Mild Demented":
        return "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-300";
      case "Moderate Demented":
        return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300";
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300";
    }
  };

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
            AI Prediction Demo
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Upload an MRI brain scan to see our AI framework in action. 
            This is a demonstration interface showing how our VGG16 + Grey Wolf Optimizer 
            system would classify Alzheimer's stages.
          </p>
        </div>

        {/* Warning Disclaimer */}
        <Card className="mb-8 border-yellow-200 dark:border-yellow-800 bg-yellow-50 dark:bg-yellow-900/10">
          <CardContent className="pt-6">
            <div className="flex items-start space-x-3">
              <AlertCircle className="h-5 w-5 text-yellow-600 dark:text-yellow-400 mt-0.5 flex-shrink-0" />
              <div className="space-y-2">
                <h3 className="font-semibold text-yellow-800 dark:text-yellow-300">
                  Important Medical Disclaimer
                </h3>
                <p className="text-yellow-700 dark:text-yellow-400 text-sm leading-relaxed">
                  This is a demonstration interface for educational and research purposes only. 
                  The results shown are mock predictions and should never be used for actual medical diagnosis. 
                  Always consult qualified healthcare professionals for medical decisions and diagnosis.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Upload Section */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Upload className="h-5 w-5" />
              <span>Upload MRI Scan</span>
            </CardTitle>
            <CardDescription>
              Select a brain MRI image file for analysis. Supported formats: JPG, PNG, DICOM
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg p-8 text-center hover:border-blue-400 dark:hover:border-blue-500 transition-colors">
              <input
                type="file"
                accept="image/*"
                onChange={handleFileSelect}
                className="hidden"
                id="file-upload"
              />
              <label htmlFor="file-upload" className="cursor-pointer">
                <Image className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600 dark:text-gray-300 mb-2">
                  Click to select an MRI image file
                </p>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  or drag and drop your file here
                </p>
              </label>
            </div>

            {selectedFile && (
              <div className="flex items-center space-x-3 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                <CheckCircle className="h-5 w-5 text-green-600 dark:text-green-400" />
                <div className="flex-1">
                  <p className="font-medium text-gray-900 dark:text-white">{selectedFile.name}</p>
                  <p className="text-sm text-gray-600 dark:text-gray-300">
                    {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
                  </p>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Predict Button */}
        <div className="text-center mb-8">
          <Button 
            onClick={handlePredict}
            disabled={!selectedFile || isProcessing}
            size="lg"
            className="px-8 py-3"
          >
            {isProcessing ? (
              <>
                <Brain className="h-4 w-4 mr-2 animate-spin" />
                Processing...
              </>
            ) : (
              <>
                <Brain className="h-4 w-4 mr-2" />
                Analyze with AI
              </>
            )}
          </Button>
        </div>

        {/* Processing Progress */}
        {isProcessing && (
          <Card className="mb-8">
            <CardContent className="pt-6">
              <div className="space-y-4">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600 dark:text-gray-300">Processing MRI scan...</span>
                  <span className="text-gray-600 dark:text-gray-300">{progress}%</span>
                </div>
                <Progress value={progress} className="w-full" />
                <div className="text-xs text-gray-500 dark:text-gray-400 space-y-1">
                  {progress > 20 && <p>✓ Image preprocessing complete</p>}
                  {progress > 40 && <p>✓ VGG16 feature extraction in progress</p>}
                  {progress > 70 && <p>✓ Grey Wolf Optimizer feature selection</p>}
                  {progress > 90 && <p>✓ Final classification stage</p>}
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Results Section */}
        {showResult && (
          <div className="space-y-6">
            <Card className="bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-gray-800 dark:to-gray-700">
              <CardHeader className="text-center">
                <CardTitle className="text-2xl">Analysis Results</CardTitle>
                <CardDescription>
                  AI prediction based on VGG16 + Grey Wolf Optimizer framework
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Main Prediction */}
                <div className="text-center space-y-4">
                  <div className="space-y-2">
                    <h3 className="text-lg font-semibold text-gray-700 dark:text-gray-300">
                      Predicted Classification
                    </h3>
                    <Badge 
                      variant="secondary" 
                      className={`text-lg px-4 py-2 ${getResultColor(mockResults.prediction)}`}
                    >
                      {mockResults.prediction}
                    </Badge>
                  </div>
                  <div className="text-3xl font-bold text-blue-600 dark:text-blue-400">
                    {mockResults.confidence}% Confidence
                  </div>
                </div>

                {/* Probability Breakdown */}
                <div className="space-y-4">
                  <h3 className="font-semibold text-gray-900 dark:text-white text-center">
                    Detailed Probability Breakdown
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {Object.entries(mockResults.probabilities).map(([stage, probability]) => (
                      <div key={stage} className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-600 dark:text-gray-300">{stage}</span>
                          <span className="font-medium">{probability}%</span>
                        </div>
                        <Progress value={probability} className="h-2" />
                      </div>
                    ))}
                  </div>
                </div>

                {/* Processing Info */}
                <div className="bg-white dark:bg-gray-800 rounded-lg p-4 grid grid-cols-2 gap-4 text-center">
                  <div>
                    <div className="text-2xl font-bold text-green-600 dark:text-green-400">
                      {mockResults.processingTime}s
                    </div>
                    <div className="text-sm text-gray-600 dark:text-gray-300">Processing Time</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-purple-600 dark:text-purple-400">4</div>
                    <div className="text-sm text-gray-600 dark:text-gray-300">Classifications</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Next Steps */}
            <Card>
              <CardHeader>
                <CardTitle>Understanding the Results</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-3">
                    <h4 className="font-semibold text-gray-900 dark:text-white">Classification Stages</h4>
                    <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-300">
                      <li><strong>Non-Demented:</strong> No signs of cognitive impairment</li>
                      <li><strong>Very Mild:</strong> Earliest detectable changes</li>
                      <li><strong>Mild:</strong> Noticeable cognitive decline</li>
                      <li><strong>Moderate:</strong> Significant impairment requiring care</li>
                    </ul>
                  </div>
                  <div className="space-y-3">
                    <h4 className="font-semibold text-gray-900 dark:text-white">Important Notes</h4>
                    <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-300">
                      <li>• Results are for demonstration purposes only</li>
                      <li>• Always consult healthcare professionals</li>
                      <li>• AI assists but doesn't replace medical expertise</li>
                      <li>• Multiple factors determine final diagnosis</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
};

export default Prediction;