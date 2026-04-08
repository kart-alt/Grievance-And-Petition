/**
 * Submit Grievance - 4-Step Wizard Form
 */

import React, { useState } from 'react'
import {
  User,
  FileText,
  Paperclip,
  CheckCircle,
  ChevronRight,
  ChevronLeft,
  AlertCircle
} from 'lucide-react'
import { Badge } from '../components/DashboardComponents'

export const SubmitPage = () => {
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    // Step 1
    full_name: '',
    email: '',
    phone: '',
    address: '',
    // Step 2
    category: '',
    title: '',
    description: '',
    location: '',
    // Step 3
    files: [],
    // Step 4
    agreed: false
  })

  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  const categories = ['Water Supply', 'Electricity', 'Road Repair', 'Healthcare', 'Sanitation', 'Public Transport', 'Waste Management', 'Others']

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }))
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }))
    }
  }

  const validateStep = () => {
    const newErrors = {}

    if (step === 1) {
      if (!formData.full_name.trim()) newErrors.full_name = 'Full name is required'
      if (!formData.email.trim()) newErrors.email = 'Email is required'
      if (!formData.phone.trim()) newErrors.phone = 'Phone number is required'
      if (!formData.address.trim()) newErrors.address = 'Address is required'
    }

    if (step === 2) {
      if (!formData.category) newErrors.category = 'Category is required'
      if (!formData.title.trim()) newErrors.title = 'Title is required'
      if (!formData.description.trim()) newErrors.description = 'Description is required'
      if (!formData.location.trim()) newErrors.location = 'Location is required'
    }

    if (step === 4) {
      if (!formData.agreed) newErrors.agreed = 'You must agree to terms'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleNext = () => {
    if (validateStep()) {
      setStep(step + 1)
    }
  }

  const handlePrev = () => {
    if (step > 1) setStep(step - 1)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (validateStep()) {
      setSubmitted(true)
      // Here you would send the form data to the backend
      console.log('Form submitted:', formData)
    }
  }

  if (submitted) {
    return (
      <div className="space-y-6">
        <div className="flex flex-col items-center justify-center py-16">
          <div className="w-16 h-16 bg-green-500/10 border border-green-500/30 rounded-full flex items-center justify-center mb-6">
            <CheckCircle size={32} className="text-green-400" />
          </div>
          <h1 className="text-4xl font-bold text-[#E6EDF3] mb-2">Grievance Submitted!</h1>
          <p className="text-[#7D8590] text-lg mb-8">Your grievance has been successfully registered</p>

          <div className="bg-[#161B22] border border-[#2A3444] rounded-lg p-8 w-full max-w-md">
            <div className="space-y-4">
              <div className="flex items-center justify-between pb-4 border-b border-[#2A3444]">
                <span className="text-[#7D8590]">Grievance ID:</span>
                <span className="font-mono text-[#F59E0B] font-bold">GR-2024-{Math.floor(Math.random() * 10000).toString().padStart(4, '0')}</span>
              </div>
              <div className="flex items-center justify-between pb-4 border-b border-[#2A3444]">
                <span className="text-[#7D8590]">Status:</span>
                <Badge text="Submitted" variant="submitted" />
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[#7D8590]">Expected Response:</span>
                <span className="text-[#E6EDF3]">Within 5 days</span>
              </div>
            </div>

            <button
              onClick={() => window.location.href = '/dashboard/grievances'}
              className="w-full mt-8 px-6 py-3 bg-gradient-to-r from-[#F59E0B] to-[#3B82F6] rounded-lg text-white font-bold hover:shadow-lg transition-all"
            >
              View All Grievances
            </button>
          </div>

          <p className="text-[#7D8590] text-sm mt-8">
            You will receive updates via email and SMS
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-[#E6EDF3]">Submit Grievance</h1>
        <p className="text-[#7D8590] text-sm mt-1">Follow the steps below to register your grievance</p>
      </div>

      {/* Progress Steps */}
      <div className="flex items-center justify-between">
        {[1, 2, 3, 4].map((s) => (
          <div key={s} className="flex items-center flex-1">
            <div
              className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-all ${
                s === step
                  ? 'bg-[#F59E0B] text-[#0D1117]'
                  : s < step
                    ? 'bg-green-500 text-white'
                    : 'bg-[#2A3444] text-[#7D8590]'
              }`}
            >
              {s < step ? '✓' : s}
            </div>
            {s < 4 && (
              <div
                className={`flex-1 h-1 mx-2 transition-all ${
                  s < step ? 'bg-green-500' : 'bg-[#2A3444]'
                }`}
              />
            )}
          </div>
        ))}
      </div>

      {/* Step Labels */}
      <div className="grid grid-cols-4 gap-2">
        <div className="text-center">
          <p className="text-xs text-[#7D8590]">Personal</p>
        </div>
        <div className="text-center">
          <p className="text-xs text-[#7D8590]">Details</p>
        </div>
        <div className="text-center">
          <p className="text-xs text-[#7D8590]">Files</p>
        </div>
        <div className="text-center">
          <p className="text-xs text-[#7D8590]">Review</p>
        </div>
      </div>

      {/* Form */}
      <form className="bg-[#161B22] border border-[#2A3444] rounded-lg p-8 space-y-6">
        {/* Step 1: Personal Information */}
        {step === 1 && (
          <div className="space-y-4">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 bg-[#F59E0B]/20 rounded-lg flex items-center justify-center">
                <User size={18} className="text-[#F59E0B]" />
              </div>
              <h2 className="text-lg font-bold text-[#E6EDF3]">Personal Information</h2>
            </div>

            <div>
              <label className="block text-sm font-semibold text-[#E6EDF3] mb-2">Full Name</label>
              <input
                type="text"
                name="full_name"
                value={formData.full_name}
                onChange={handleInputChange}
                placeholder="Enter your full name"
                className={`w-full bg-[#0D1117] border rounded-lg px-4 py-2.5 text-[#E6EDF3] placeholder-[#7D8590] focus:outline-none transition-colors ${
                  errors.full_name ? 'border-red-500/50' : 'border-[#2A3444] focus:border-[#F59E0B]'
                }`}
              />
              {errors.full_name && (
                <p className="text-red-400 text-xs mt-1 flex items-center gap-1">
                  <AlertCircle size={12} />
                  {errors.full_name}
                </p>
              )}
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-[#E6EDF3] mb-2">Email</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="your@email.com"
                  className={`w-full bg-[#0D1117] border rounded-lg px-4 py-2.5 text-[#E6EDF3] placeholder-[#7D8590] focus:outline-none transition-colors ${
                    errors.email ? 'border-red-500/50' : 'border-[#2A3444] focus:border-[#F59E0B]'
                  }`}
                />
                {errors.email && (
                  <p className="text-red-400 text-xs mt-1 flex items-center gap-1">
                    <AlertCircle size={12} />
                    {errors.email}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm font-semibold text-[#E6EDF3] mb-2">Phone</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  placeholder="+91 XXXXX XXXXX"
                  className={`w-full bg-[#0D1117] border rounded-lg px-4 py-2.5 text-[#E6EDF3] placeholder-[#7D8590] focus:outline-none transition-colors ${
                    errors.phone ? 'border-red-500/50' : 'border-[#2A3444] focus:border-[#F59E0B]'
                  }`}
                />
                {errors.phone && (
                  <p className="text-red-400 text-xs mt-1 flex items-center gap-1">
                    <AlertCircle size={12} />
                    {errors.phone}
                  </p>
                )}
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-[#E6EDF3] mb-2">Address</label>
              <textarea
                name="address"
                value={formData.address}
                onChange={handleInputChange}
                placeholder="Enter your full address"
                rows="3"
                className={`w-full bg-[#0D1117] border rounded-lg px-4 py-2.5 text-[#E6EDF3] placeholder-[#7D8590] focus:outline-none transition-colors resize-none ${
                  errors.address ? 'border-red-500/50' : 'border-[#2A3444] focus:border-[#F59E0B]'
                }`}
              />
              {errors.address && (
                <p className="text-red-400 text-xs mt-1 flex items-center gap-1">
                  <AlertCircle size={12} />
                  {errors.address}
                </p>
              )}
            </div>
          </div>
        )}

        {/* Step 2: Grievance Details */}
        {step === 2 && (
          <div className="space-y-4">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 bg-[#F59E0B]/20 rounded-lg flex items-center justify-center">
                <FileText size={18} className="text-[#F59E0B]" />
              </div>
              <h2 className="text-lg font-bold text-[#E6EDF3]">Grievance Details</h2>
            </div>

            <div>
              <label className="block text-sm font-semibold text-[#E6EDF3] mb-2">Category</label>
              <select
                name="category"
                value={formData.category}
                onChange={handleInputChange}
                className={`w-full bg-[#0D1117] border rounded-lg px-4 py-2.5 text-[#E6EDF3] focus:outline-none transition-colors ${
                  errors.category ? 'border-red-500/50' : 'border-[#2A3444] focus:border-[#F59E0B]'
                }`}
              >
                <option value="">Select a category</option>
                {categories.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
              {errors.category && (
                <p className="text-red-400 text-xs mt-1 flex items-center gap-1">
                  <AlertCircle size={12} />
                  {errors.category}
                </p>
              )}
            </div>

            <div>
              <label className="block text-sm font-semibold text-[#E6EDF3] mb-2">Title</label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleInputChange}
                placeholder="Brief title of your grievance"
                className={`w-full bg-[#0D1117] border rounded-lg px-4 py-2.5 text-[#E6EDF3] placeholder-[#7D8590] focus:outline-none transition-colors ${
                  errors.title ? 'border-red-500/50' : 'border-[#2A3444] focus:border-[#F59E0B]'
                }`}
              />
              {errors.title && (
                <p className="text-red-400 text-xs mt-1 flex items-center gap-1">
                  <AlertCircle size={12} />
                  {errors.title}
                </p>
              )}
            </div>

            <div>
              <label className="block text-sm font-semibold text-[#E6EDF3] mb-2">Description</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                placeholder="Describe your grievance in detail"
                rows="4"
                className={`w-full bg-[#0D1117] border rounded-lg px-4 py-2.5 text-[#E6EDF3] placeholder-[#7D8590] focus:outline-none transition-colors resize-none ${
                  errors.description ? 'border-red-500/50' : 'border-[#2A3444] focus:border-[#F59E0B]'
                }`}
              />
              {errors.description && (
                <p className="text-red-400 text-xs mt-1 flex items-center gap-1">
                  <AlertCircle size={12} />
                  {errors.description}
                </p>
              )}
            </div>

            <div>
              <label className="block text-sm font-semibold text-[#E6EDF3] mb-2">Location</label>
              <input
                type="text"
                name="location"
                value={formData.location}
                onChange={handleInputChange}
                placeholder="Specific location where issue occurred"
                className={`w-full bg-[#0D1117] border rounded-lg px-4 py-2.5 text-[#E6EDF3] placeholder-[#7D8590] focus:outline-none transition-colors ${
                  errors.location ? 'border-red-500/50' : 'border-[#2A3444] focus:border-[#F59E0B]'
                }`}
              />
              {errors.location && (
                <p className="text-red-400 text-xs mt-1 flex items-center gap-1">
                  <AlertCircle size={12} />
                  {errors.location}
                </p>
              )}
            </div>
          </div>
        )}

        {/* Step 3: Supporting Files */}
        {step === 3 && (
          <div className="space-y-4">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 bg-[#F59E0B]/20 rounded-lg flex items-center justify-center">
                <Paperclip size={18} className="text-[#F59E0B]" />
              </div>
              <h2 className="text-lg font-bold text-[#E6EDF3]">Supporting Files (Optional)</h2>
            </div>

            <div className="border-2 border-dashed border-[#2A3444] rounded-lg p-8 text-center hover:border-[#F59E0B] transition-colors cursor-pointer">
              <Paperclip size={32} className="text-[#7D8590] mx-auto mb-3" />
              <p className="text-[#E6EDF3] font-semibold">Drag and drop files here</p>
              <p className="text-[#7D8590] text-sm">or click to browse</p>
              <p className="text-[#7D8590] text-xs mt-2">Max 5 files, 10MB each</p>
              <input type="file" multiple className="hidden" />
            </div>

            <p className="text-[#7D8590] text-sm">
              You can upload photos, documents, or videos as evidence
            </p>
          </div>
        )}

        {/* Step 4: Review and Confirm */}
        {step === 4 && (
          <div className="space-y-4">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 bg-[#F59E0B]/20 rounded-lg flex items-center justify-center">
                <CheckCircle size={18} className="text-[#F59E0B]" />
              </div>
              <h2 className="text-lg font-bold text-[#E6EDF3]">Review & Confirm</h2>
            </div>

            <div className="space-y-3 bg-[#0D1117] border border-[#2A3444] rounded-lg p-4">
              <div className="pb-3 border-b border-[#2A3444]">
                <p className="text-xs text-[#7D8590] font-semibold">NAME</p>
                <p className="text-[#E6EDF3] font-semibold">{formData.full_name}</p>
              </div>
              <div className="pb-3 border-b border-[#2A3444]">
                <p className="text-xs text-[#7D8590] font-semibold">EMAIL & PHONE</p>
                <p className="text-[#E6EDF3]">{formData.email} • {formData.phone}</p>
              </div>
              <div className="pb-3 border-b border-[#2A3444]">
                <p className="text-xs text-[#7D8590] font-semibold">CATEGORY</p>
                <Badge text={formData.category} variant="category" />
              </div>
              <div className="pb-3 border-b border-[#2A3444]">
                <p className="text-xs text-[#7D8590] font-semibold">GRIEVANCE TITLE</p>
                <p className="text-[#E6EDF3]">{formData.title}</p>
              </div>
              <div>
                <p className="text-xs text-[#7D8590] font-semibold">DESCRIPTION</p>
                <p className="text-[#E6EDF3] text-sm mt-1">{formData.description}</p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-4 bg-blue-500/10 border border-blue-500/20 rounded-lg">
              <input
                type="checkbox"
                name="agreed"
                id="agreed"
                checked={formData.agreed}
                onChange={handleInputChange}
                className="w-4 h-4 mt-0.5 rounded bg-[#2A3444] border-[#3A4454] cursor-pointer"
              />
              <label htmlFor="agreed" className="text-sm text-[#E6EDF3] cursor-pointer">
                I confirm that the information provided is accurate and true to the best of my knowledge. I understand the terms and conditions.
              </label>
            </div>
            {errors.agreed && (
              <p className="text-red-400 text-xs flex items-center gap-1">
                <AlertCircle size={12} />
                {errors.agreed}
              </p>
            )}
          </div>
        )}
      </form>

      {/* Buttons */}
      <div className="flex items-center justify-between">
        <button
          onClick={handlePrev}
          disabled={step === 1}
          className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition-all ${
            step === 1
              ? 'bg-[#2A3444] text-[#7D8590] cursor-not-allowed'
              : 'bg-[#1C2333] border border-[#2A3444] text-[#E6EDF3] hover:bg-[#161B22]'
          }`}
        >
          <ChevronLeft size={16} />
          Previous
        </button>

        {step === 4 ? (
          <button
            onClick={handleSubmit}
            className="flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-[#F59E0B] to-[#3B82F6] rounded-lg text-white font-bold hover:shadow-lg transition-all"
          >
            <CheckCircle size={16} />
            Submit Grievance
          </button>
        ) : (
          <button
            onClick={handleNext}
            className="flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-[#F59E0B] to-[#3B82F6] rounded-lg text-white font-bold hover:shadow-lg transition-all"
          >
            Next Step
            <ChevronRight size={16} />
          </button>
        )}
      </div>
    </div>
  )
}

export default SubmitPage
