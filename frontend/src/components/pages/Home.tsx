'use client'

import Link from 'next/link'
import { ArrowRight, Video, FileText, Brain, Target, Upload } from 'lucide-react'

const Home = () => {
  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <section className="text-center space-y-8">
        <div className="space-y-4">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900">
            Master Your
            <span className="text-primary-600"> Interview Skills</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Practice with AI-powered interviews tailored to your resume and job requirements. 
            Get instant feedback on your STAR responses, clarity, and emotional cues.
          </p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/resume-upload"
            className="btn btn-primary btn-lg inline-flex items-center space-x-2"
          >
            <span>Get Started</span>
            <ArrowRight className="w-5 h-5" />
          </Link>
          <Link
            href="/dashboard"
            className="btn btn-secondary btn-lg"
          >
            View Dashboard
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
        <div className="card text-center space-y-4">
          <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mx-auto">
            <Upload className="w-6 h-6 text-primary-600" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900">Resume Parsing</h3>
          <p className="text-gray-600">
            Upload your resume and let AI extract your skills, experience, and qualifications.
          </p>
        </div>

        <div className="card text-center space-y-4">
          <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mx-auto">
            <Brain className="w-6 h-6 text-primary-600" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900">Smart Questions</h3>
          <p className="text-gray-600">
            Get personalized interview questions based on your resume and target job.
          </p>
        </div>

        <div className="card text-center space-y-4">
          <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mx-auto">
            <Video className="w-6 h-6 text-primary-600" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900">Video Recording</h3>
          <p className="text-gray-600">
            Record your responses with webcam and get real-time transcription.
          </p>
        </div>

        <div className="card text-center space-y-4">
          <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mx-auto">
            <Target className="w-6 h-6 text-primary-600" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900">AI Feedback</h3>
          <p className="text-gray-600">
            Receive detailed feedback on STAR structure, clarity, and emotional cues.
          </p>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="space-y-8">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">How It Works</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Follow these simple steps to improve your interview skills with AI-powered coaching.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="text-center space-y-4">
            <div className="w-16 h-16 bg-primary-600 rounded-full flex items-center justify-center mx-auto text-white text-2xl font-bold">
              1
            </div>
            <h3 className="text-xl font-semibold text-gray-900">Upload Resume</h3>
            <p className="text-gray-600">
              Upload your resume in PDF or Word format. Our AI will analyze your experience and skills.
            </p>
          </div>

          <div className="text-center space-y-4">
            <div className="w-16 h-16 bg-primary-600 rounded-full flex items-center justify-center mx-auto text-white text-2xl font-bold">
              2
            </div>
            <h3 className="text-xl font-semibold text-gray-900">Practice Interview</h3>
            <p className="text-gray-600">
              Answer AI-generated questions while recording your responses via webcam.
            </p>
          </div>

          <div className="text-center space-y-4">
            <div className="w-16 h-16 bg-primary-600 rounded-full flex items-center justify-center mx-auto text-white text-2xl font-bold">
              3
            </div>
            <h3 className="text-xl font-semibold text-gray-900">Get Feedback</h3>
            <p className="text-gray-600">
              Receive comprehensive feedback on your performance and areas for improvement.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home 