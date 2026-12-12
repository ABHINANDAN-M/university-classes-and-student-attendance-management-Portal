import React, { useState, useRef, useEffect } from 'react';
import { Camera, CheckCircle, XCircle, Scan, Upload } from 'lucide-react';

export const FaceRecognitionSystem: React.FC = () => {
  const [isScanning, setIsScanning] = useState(false);
  const [recognizedStudent, setRecognizedStudent] = useState<string | null>(null);
  const [scanResult, setScanResult] = useState<'success' | 'failed' | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);

  const startCamera = async () => {
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({ 
        video: { 
          width: { ideal: 640 },
          height: { ideal: 480 }
        } 
      });
      setStream(mediaStream);
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
        videoRef.current.play();
      }
    } catch (error) {
      console.error('Error accessing camera:', error);
      alert('Unable to access camera. Please ensure camera permissions are granted.');
    }
  };

  const stopCamera = () => {
    if (stream) {
      stream.getTracks().forEach(track => track.stop());
      setStream(null);
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
  };

  const simulateFaceRecognition = () => {
    setIsScanning(true);
    setScanResult(null);
    setRecognizedStudent(null);

    // Simulate recognition process
    setTimeout(() => {
      const students = JSON.parse(localStorage.getItem('users') || '[]')
        .filter((u: any) => u.role === 'student');
      
      if (students.length > 0) {
        // Simulate random recognition (80% success rate)
        const isRecognized = Math.random() > 0.2;
        
        if (isRecognized) {
          const randomStudent = students[Math.floor(Math.random() * students.length)];
          setRecognizedStudent(randomStudent.name);
          setScanResult('success');
          
          // Save attendance record
          const attendanceRecord = {
            id: `face-${Date.now()}`,
            studentId: randomStudent.id,
            teacherId: 'system',
            classId: 'default',
            date: new Date().toISOString().split('T')[0],
            status: 'present',
            method: 'face-recognition',
            timestamp: new Date().toISOString(),
          };
          
          const existingRecords = JSON.parse(localStorage.getItem('attendanceRecords') || '[]');
          localStorage.setItem('attendanceRecords', JSON.stringify([...existingRecords, attendanceRecord]));
        } else {
          setScanResult('failed');
        }
      } else {
        setScanResult('failed');
      }
      
      setIsScanning(false);
    }, 3000);
  };

  const captureImage = () => {
    if (videoRef.current && canvasRef.current) {
      const canvas = canvasRef.current;
      const video = videoRef.current;
      const ctx = canvas.getContext('2d');
      
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      
      if (ctx) {
        ctx.drawImage(video, 0, 0);
        simulateFaceRecognition();
      }
    }
  };

  useEffect(() => {
    return () => {
      stopCamera();
    };
  }, []);

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-gray-900">Face Recognition Attendance</h3>
          <div className="flex items-center space-x-2">
            <div className={`w-3 h-3 rounded-full ${isScanning ? 'bg-yellow-400 animate-pulse' : 'bg-green-400'}`}></div>
            <span className="text-sm text-gray-500">
              {isScanning ? 'Scanning...' : 'Ready'}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Camera View */}
          <div className="space-y-4">
            <div className="relative bg-gray-900 rounded-lg overflow-hidden aspect-video">
              {stream ? (
                <>
                  <video
                    ref={videoRef}
                    className="w-full h-full object-cover"
                    autoPlay
                    muted
                  />
                  {isScanning && (
                    <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-50">
                      <div className="text-center">
                        <div className="animate-spin rounded-full h-12 w-12 border-4 border-white border-t-transparent mx-auto mb-4"></div>
                        <p className="text-white">Analyzing face...</p>
                      </div>
                    </div>
                  )}
                  <div className="absolute top-4 left-4 right-4">
                    <div className="border-2 border-white opacity-50 rounded-lg aspect-square max-w-48 mx-auto"></div>
                  </div>
                </>
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <div className="text-center text-gray-400">
                    <Camera className="w-16 h-16 mx-auto mb-4" />
                    <p>Camera not active</p>
                  </div>
                </div>
              )}
            </div>

            <div className="flex space-x-3">
              {!stream ? (
                <button
                  onClick={startCamera}
                  className="flex-1 flex items-center justify-center space-x-2 px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  <Camera className="w-5 h-5" />
                  <span>Start Camera</span>
                </button>
              ) : (
                <>
                  <button
                    onClick={captureImage}
                    disabled={isScanning}
                    className="flex-1 flex items-center justify-center space-x-2 px-4 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    <Scan className="w-5 h-5" />
                    <span>Scan Face</span>
                  </button>
                  <button
                    onClick={stopCamera}
                    className="px-4 py-3 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
                  >
                    Stop
                  </button>
                </>
              )}
            </div>
          </div>

          {/* Results Panel */}
          <div className="space-y-4">
            <div className="bg-gray-50 rounded-lg p-6">
              <h4 className="font-medium text-gray-900 mb-4">Recognition Status</h4>
              
              {scanResult === 'success' && recognizedStudent && (
                <div className="flex items-center space-x-3 text-green-700 bg-green-50 p-4 rounded-lg">
                  <CheckCircle className="w-6 h-6" />
                  <div>
                    <p className="font-medium">Recognition Successful!</p>
                    <p className="text-sm">Student: {recognizedStudent}</p>
                    <p className="text-sm">Attendance marked as Present</p>
                  </div>
                </div>
              )}

              {scanResult === 'failed' && (
                <div className="flex items-center space-x-3 text-red-700 bg-red-50 p-4 rounded-lg">
                  <XCircle className="w-6 h-6" />
                  <div>
                    <p className="font-medium">Recognition Failed</p>
                    <p className="text-sm">Face not recognized or not in database</p>
                  </div>
                </div>
              )}

              {!scanResult && !isScanning && (
                <div className="text-gray-500 p-4 text-center">
                  <Scan className="w-8 h-8 mx-auto mb-2 opacity-50" />
                  <p>Position your face in the camera view and click "Scan Face"</p>
                </div>
              )}

              {isScanning && (
                <div className="text-blue-700 bg-blue-50 p-4 rounded-lg text-center">
                  <div className="animate-pulse">
                    <Scan className="w-8 h-8 mx-auto mb-2" />
                    <p>Analyzing facial features...</p>
                  </div>
                </div>
              )}
            </div>

            <div className="bg-gray-50 rounded-lg p-6">
              <h4 className="font-medium text-gray-900 mb-4">Instructions</h4>
              <ol className="list-decimal list-inside space-y-2 text-sm text-gray-600">
                <li>Click "Start Camera" to enable face recognition</li>
                <li>Position your face within the frame</li>
                <li>Ensure good lighting and face the camera directly</li>
                <li>Click "Scan Face" to begin recognition</li>
                <li>Wait for the system to process and identify you</li>
              </ol>
            </div>
          </div>
        </div>

        <canvas ref={canvasRef} className="hidden" />
      </div>

      {/* Face Recognition Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Today's Scans</p>
              <p className="text-2xl font-bold text-gray-900">12</p>
            </div>
            <Scan className="w-8 h-8 text-blue-600" />
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Success Rate</p>
              <p className="text-2xl font-bold text-gray-900">85%</p>
            </div>
            <CheckCircle className="w-8 h-8 text-green-600" />
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Failed Attempts</p>
              <p className="text-2xl font-bold text-gray-900">3</p>
            </div>
            <XCircle className="w-8 h-8 text-red-600" />
          </div>
        </div>
      </div>
    </div>
  );
};