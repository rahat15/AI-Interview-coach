'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Upload, FileText, AlertCircle, CheckCircle } from 'lucide-react'
import { useDropzone } from 'react-dropzone'
import toast from 'react-hot-toast'
import Card from '@/components/ui/Card'
import Button from '@/components/ui/Button'
import Input from '@/components/ui/Input'
import { resumeAPI } from '@/services/api'

const ResumeUpload = () => {
  const router = useRouter()
  const [jobDescription, setJobDescription] = useState('')
  const [isUploading, setIsUploading] = useState(false)
  const [uploadedFile, setUploadedFile] = useState<File | null>(null)

  const onDrop = (acceptedFiles: File[]) => {
    const file = acceptedFiles[0]
    if (file) {
      setUploadedFile(file)
      toast.success('Resume selected successfully!')
    }
  }

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'application/pdf': ['.pdf'],
      'application/msword': ['.doc'],
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx']
    },
    maxFiles: 1,
    maxSize: 5 * 1024 * 1024, // 5MB
  })

  const handleUpload = async () => {
    if (!uploadedFile) {
      toast.error('Please select a resume file')
      return
    }

    setIsUploading(true)
    try {
      const response = await resumeAPI.upload(uploadedFile, jobDescription)
      
      if (response.success) {
        toast.success('Resume uploaded successfully!')
        // Navigate to interview page with the resume ID
        router.push(`/interview?resumeId=${response.data.id}`)
      } else {
        toast.error(response.error || 'Failed to upload resume')
      }
    } catch (error) {
      console.error('Upload error:', error)
      toast.error('Failed to upload resume. Please try again.')
    } finally {
      setIsUploading(false)
    }
  }

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes'
    const k = 1024
    const sizes = ['Bytes', 'KB', 'MB', 'GB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
  }

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <div className="text-center space-y-4">
        <h1 className="text-3xl font-bold text-gray-900">Upload Your Resume</h1>
        <p className="text-gray-600">
          Upload your resume to get personalized interview questions based on your experience and skills.
        </p>
      </div>

      <Card className="space-y-6">
        {/* File Upload Area */}
        <div className="space-y-4">
          <h2 className="text-lg font-semibold text-gray-900">Resume File</h2>
          
          <div
            {...getRootProps()}
            className={`
              border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors
              ${isDragActive 
                ? 'border-primary-500 bg-primary-50' 
                : 'border-gray-300 hover:border-primary-400 hover:bg-gray-50'
              }
            `}
          >
            <input {...getInputProps()} />
            
            {uploadedFile ? (
              <div className="space-y-2">
                <CheckCircle className="w-12 h-12 text-success-600 mx-auto" />
                <div className="space-y-1">
                  <p className="text-sm font-medium text-gray-900">{uploadedFile.name}</p>
                  <p className="text-xs text-gray-500">{formatFileSize(uploadedFile.size)}</p>
                </div>
                <p className="text-xs text-gray-500">Click to select a different file</p>
              </div>
            ) : (
              <div className="space-y-2">
                <Upload className="w-12 h-12 text-gray-400 mx-auto" />
                <div className="space-y-1">
                  <p className="text-sm font-medium text-gray-900">
                    {isDragActive ? 'Drop your resume here' : 'Drag & drop your resume here'}
                  </p>
                  <p className="text-xs text-gray-500">or click to browse</p>
                </div>
                <div className="flex items-center justify-center space-x-4 text-xs text-gray-500">
                  <span>PDF, DOC, DOCX</span>
                  <span>•</span>
                  <span>Max 5MB</span>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Job Description */}
        <div className="space-y-4">
          <h2 className="text-lg font-semibold text-gray-900">Job Description (Optional)</h2>
          <p className="text-sm text-gray-600">
            Add a job description to get more targeted interview questions.
          </p>
          
          <div className="space-y-2">
            <textarea
              value={jobDescription}
              onChange={(e) => setJobDescription(e.target.value)}
              placeholder="Paste the job description here to get more relevant questions..."
              className="block w-full rounded-lg border border-gray-300 px-3 py-2 text-sm placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500 resize-none"
              rows={6}
            />
          </div>
        </div>

        {/* Upload Button */}
        <div className="flex justify-end space-x-3">
          <Button
            variant="secondary"
            onClick={() => router.back()}
            disabled={isUploading}
          >
            Cancel
          </Button>
          <Button
            onClick={handleUpload}
            loading={isUploading}
            disabled={!uploadedFile}
          >
            {isUploading ? 'Uploading...' : 'Upload & Continue'}
          </Button>
        </div>
      </Card>

      {/* Tips */}
      <Card padding="sm" shadow="none" className="bg-blue-50 border-blue-200">
        <div className="flex items-start space-x-3">
          <AlertCircle className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
          <div className="space-y-2">
            <h3 className="text-sm font-medium text-blue-900">Tips for better results</h3>
            <ul className="text-sm text-blue-800 space-y-1">
              <li>• Use a recent, up-to-date resume</li>
              <li>• Include detailed job descriptions and achievements</li>
              <li>• Add relevant skills and technologies</li>
              <li>• Provide a job description for targeted questions</li>
            </ul>
          </div>
        </div>
      </Card>
    </div>
  )
}

export default ResumeUpload 