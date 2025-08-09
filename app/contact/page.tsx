"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import { Mail, Phone, MapPin, Clock, CheckCircle, AlertCircle } from "lucide-react"

export default function ContactPage() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    company: "",
    services: [] as string[],
    projectType: "",
    budget: [1000],
    timeline: "",
    description: "",
    requirements: [] as string[],
    files: null as FileList | null,
  })

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle")
  const [formProgress, setFormProgress] = useState(0)

  const calculateProgress = () => {
    const fields = [
      formData.fullName,
      formData.email,
      formData.services.length > 0,
      formData.projectType,
      formData.description.length >= 50,
    ]
    const completed = fields.filter(Boolean).length
    return Math.round((completed / fields.length) * 100)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false)
      setSubmitStatus("success")
    }, 2000)
  }

  const handleServiceChange = (service: string, checked: boolean) => {
    if (checked) {
      setFormData((prev) => ({
        ...prev,
        services: [...prev.services, service],
      }))
    } else {
      setFormData((prev) => ({
        ...prev,
        services: prev.services.filter((s) => s !== service),
      }))
    }
  }

  const handleRequirementChange = (requirement: string, checked: boolean) => {
    if (checked) {
      setFormData((prev) => ({
        ...prev,
        requirements: [...prev.requirements, requirement],
      }))
    } else {
      setFormData((prev) => ({
        ...prev,
        requirements: prev.requirements.filter((r) => r !== requirement),
      }))
    }
  }

  const getBudgetLabel = (value: number) => {
    if (value < 500) return "Under $500"
    if (value < 1500) return "$500 - $1,500"
    if (value < 5000) return "$1,500 - $5,000"
    if (value < 10000) return "$5,000 - $10,000"
    return "$10,000+ Enterprise"
  }

  return (
    <div className="min-h-screen pt-[70px]">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-b from-[#0a0a0a] to-[#1a1a1a]">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Let's Create Something <span className="gradient-text">Amazing</span>
          </h1>
          <p className="text-[#9ca3af] text-lg max-w-3xl mx-auto">
            Ready to transform your vision into stunning visual content? Get in touch for a personalized quote and let's
            bring your creative ideas to life.
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Contact Information */}
          <div className="lg:col-span-1">
            <div className="bg-[#1a1a1a] p-8 rounded-lg border border-[#374151]/20 sticky top-24">
              <h2 className="text-2xl font-bold mb-6 text-white">Get in Touch</h2>

              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <Mail className="text-[#dc2626] mt-1" size={20} />
                  <div>
                    <h3 className="font-semibold text-white">Email</h3>
                    <p className="text-[#9ca3af] text-sm">hello@tamotion.com</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <Phone className="text-[#dc2626] mt-1" size={20} />
                  <div>
                    <h3 className="font-semibold text-white">Phone</h3>
                    <p className="text-[#9ca3af] text-sm">Available on request</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <MapPin className="text-[#dc2626] mt-1" size={20} />
                  <div>
                    <h3 className="font-semibold text-white">Location</h3>
                    <p className="text-[#9ca3af] text-sm">South India</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <Clock className="text-[#dc2626] mt-1" size={20} />
                  <div>
                    <h3 className="font-semibold text-white">Response Time</h3>
                    <p className="text-[#9ca3af] text-sm">Within 24 hours</p>
                  </div>
                </div>
              </div>

              <div className="mt-8 p-4 bg-[#0a0a0a] rounded-lg border border-[#dc2626]/20">
                <h4 className="font-semibold text-white mb-2">Quick Response Guarantee</h4>
                <p className="text-[#9ca3af] text-sm">
                  We respond to all inquiries within 24 hours. For urgent projects, we offer same-day consultation.
                </p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <div className="bg-[#1a1a1a] p-8 rounded-lg border border-[#374151]/20">
              {/* Progress Bar */}
              <div className="mb-8">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm text-[#9ca3af]">Form Progress</span>
                  <span className="text-sm text-[#dc2626] font-medium">{calculateProgress()}%</span>
                </div>
                <div className="w-full bg-[#374151] rounded-full h-2">
                  <div
                    className="bg-gradient-to-r from-[#dc2626] to-[#b91c1c] h-2 rounded-full transition-all duration-300"
                    style={{ width: `${calculateProgress()}%` }}
                  ></div>
                </div>
              </div>

              {submitStatus === "success" ? (
                <div className="text-center py-12">
                  <CheckCircle className="text-green-500 mx-auto mb-4" size={64} />
                  <h3 className="text-2xl font-bold text-white mb-4">Thank You!</h3>
                  <p className="text-[#9ca3af] mb-6">
                    Your message has been sent successfully. We'll get back to you within 24 hours with a detailed
                    response.
                  </p>
                  <Button
                    onClick={() => setSubmitStatus("idle")}
                    className="bg-[#dc2626] hover:bg-[#b91c1c] text-white"
                  >
                    Send Another Message
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-8">
                  {/* Personal Information */}
                  <div>
                    <h3 className="text-xl font-semibold text-white mb-6">Personal Information</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <Label htmlFor="fullName" className="text-white">
                          Full Name *
                        </Label>
                        <Input
                          id="fullName"
                          value={formData.fullName}
                          onChange={(e) => setFormData((prev) => ({ ...prev, fullName: e.target.value }))}
                          className="bg-[#374151] border-[#374151] text-white focus:border-[#dc2626] focus:ring-[#dc2626]"
                          required
                        />
                      </div>
                      <div>
                        <Label htmlFor="email" className="text-white">
                          Email Address *
                        </Label>
                        <Input
                          id="email"
                          type="email"
                          value={formData.email}
                          onChange={(e) => setFormData((prev) => ({ ...prev, email: e.target.value }))}
                          className="bg-[#374151] border-[#374151] text-white focus:border-[#dc2626] focus:ring-[#dc2626]"
                          required
                        />
                      </div>
                      <div>
                        <Label htmlFor="phone" className="text-white">
                          Phone Number
                        </Label>
                        <Input
                          id="phone"
                          type="tel"
                          value={formData.phone}
                          onChange={(e) => setFormData((prev) => ({ ...prev, phone: e.target.value }))}
                          className="bg-[#374151] border-[#374151] text-white focus:border-[#dc2626] focus:ring-[#dc2626]"
                        />
                      </div>
                      <div>
                        <Label htmlFor="company" className="text-white">
                          Company/Organization
                        </Label>
                        <Input
                          id="company"
                          value={formData.company}
                          onChange={(e) => setFormData((prev) => ({ ...prev, company: e.target.value }))}
                          className="bg-[#374151] border-[#374151] text-white focus:border-[#dc2626] focus:ring-[#dc2626]"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Project Details */}
                  <div>
                    <h3 className="text-xl font-semibold text-white mb-6">Project Details</h3>

                    {/* Services Interest */}
                    <div className="mb-6">
                      <Label className="text-white mb-3 block">Services of Interest *</Label>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {["Visual Design", "Motion Editing", "Logo Design", "Vector Art"].map((service) => (
                          <div key={service} className="flex items-center space-x-2">
                            <Checkbox
                              id={service}
                              checked={formData.services.includes(service)}
                              onCheckedChange={(checked) => handleServiceChange(service, checked as boolean)}
                              className="border-[#374151] data-[state=checked]:bg-[#dc2626] data-[state=checked]:border-[#dc2626]"
                            />
                            <Label htmlFor={service} className="text-[#9ca3af]">
                              {service}
                            </Label>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Project Type */}
                    <div className="mb-6">
                      <Label className="text-white mb-3 block">Project Type *</Label>
                      <RadioGroup
                        value={formData.projectType}
                        onValueChange={(value) => setFormData((prev) => ({ ...prev, projectType: value }))}
                        className="grid grid-cols-1 md:grid-cols-2 gap-4"
                      >
                        {["One-time project", "Ongoing partnership", "Rush delivery", "Package deal"].map((type) => (
                          <div key={type} className="flex items-center space-x-2">
                            <RadioGroupItem value={type} id={type} className="border-[#374151] text-[#dc2626]" />
                            <Label htmlFor={type} className="text-[#9ca3af]">
                              {type}
                            </Label>
                          </div>
                        ))}
                      </RadioGroup>
                    </div>

                    {/* Budget Range */}
                    <div className="mb-6">
                      <Label className="text-white mb-3 block">Budget Range</Label>
                      <div className="px-4">
                        <Slider
                          value={formData.budget}
                          onValueChange={(value) => setFormData((prev) => ({ ...prev, budget: value }))}
                          max={15000}
                          min={100}
                          step={100}
                          className="w-full"
                        />
                        <div className="flex justify-between text-sm text-[#9ca3af] mt-2">
                          <span>$100</span>
                          <span className="text-[#dc2626] font-medium">{getBudgetLabel(formData.budget[0])}</span>
                          <span>$15,000+</span>
                        </div>
                      </div>
                    </div>

                    {/* Timeline */}
                    <div className="mb-6">
                      <Label htmlFor="timeline" className="text-white">
                        Project Timeline
                      </Label>
                      <Select
                        value={formData.timeline}
                        onValueChange={(value) => setFormData((prev) => ({ ...prev, timeline: value }))}
                      >
                        <SelectTrigger className="bg-[#374151] border-[#374151] text-white">
                          <SelectValue placeholder="Select timeline" />
                        </SelectTrigger>
                        <SelectContent className="bg-[#374151] border-[#374151]">
                          <SelectItem value="rush">Rush (1-3 days)</SelectItem>
                          <SelectItem value="standard">Standard (1-2 weeks)</SelectItem>
                          <SelectItem value="extended">Extended (1+ month)</SelectItem>
                          <SelectItem value="flexible">Flexible</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  {/* Project Description */}
                  <div>
                    <h3 className="text-xl font-semibold text-white mb-6">Project Description</h3>

                    <div className="mb-6">
                      <Label htmlFor="description" className="text-white">
                        Detailed Project Description *
                      </Label>
                      <Textarea
                        id="description"
                        value={formData.description}
                        onChange={(e) => setFormData((prev) => ({ ...prev, description: e.target.value }))}
                        placeholder="Please describe your project in detail. Include your goals, target audience, style preferences, and any specific requirements..."
                        className="bg-[#374151] border-[#374151] text-white focus:border-[#dc2626] focus:ring-[#dc2626] min-h-[120px]"
                        required
                      />
                      <div className="text-right text-sm text-[#9ca3af] mt-1">
                        {formData.description.length}/50 characters minimum
                      </div>
                    </div>

                    {/* Special Requirements */}
                    <div className="mb-6">
                      <Label className="text-white mb-3 block">Special Requirements</Label>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {[
                          "Rush delivery",
                          "Specific software compatibility",
                          "Multiple format delivery",
                          "Source files included",
                          "Unlimited revisions",
                          "Extended support",
                        ].map((requirement) => (
                          <div key={requirement} className="flex items-center space-x-2">
                            <Checkbox
                              id={requirement}
                              checked={formData.requirements.includes(requirement)}
                              onCheckedChange={(checked) => handleRequirementChange(requirement, checked as boolean)}
                              className="border-[#374151] data-[state=checked]:bg-[#dc2626] data-[state=checked]:border-[#dc2626]"
                            />
                            <Label htmlFor={requirement} className="text-[#9ca3af] text-sm">
                              {requirement}
                            </Label>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* File Upload */}
                    <div className="mb-6">
                      <Label htmlFor="files" className="text-white">
                        Reference Files
                      </Label>
                      <div className="mt-2 border-2 border-dashed border-[#374151] rounded-lg p-6 text-center hover:border-[#dc2626] transition-colors">
                        <input
                          type="file"
                          id="files"
                          multiple
                          onChange={(e) => setFormData((prev) => ({ ...prev, files: e.target.files }))}
                          className="hidden"
                        />
                        <Label htmlFor="files" className="cursor-pointer">
                          <div className="text-[#9ca3af]">
                            <p className="mb-2">Drop files here or click to upload</p>
                            <p className="text-sm">Supports: JPG, PNG, PDF, AI, PSD (Max 10MB each)</p>
                          </div>
                        </Label>
                      </div>
                    </div>
                  </div>

                  {/* Submit Button */}
                  <div className="pt-6 border-t border-[#374151]/20">
                    <Button
                      type="submit"
                      disabled={isSubmitting || formData.description.length < 50}
                      className="w-full bg-gradient-to-r from-[#dc2626] to-[#b91c1c] hover:from-[#b91c1c] hover:to-[#7f1d1d] text-white py-3 text-lg font-semibold rounded-md transition-all duration-300 hover:scale-105 red-glow disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isSubmitting ? (
                        <div className="flex items-center justify-center">
                          <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                          Sending Message...
                        </div>
                      ) : (
                        "Send Project Details"
                      )}
                    </Button>

                    {submitStatus === "error" && (
                      <div className="mt-4 p-4 bg-red-900/20 border border-red-500/20 rounded-lg flex items-center">
                        <AlertCircle className="text-red-500 mr-2" size={20} />
                        <span className="text-red-400">There was an error sending your message. Please try again.</span>
                      </div>
                    )}

                    <p className="text-[#9ca3af] text-sm text-center mt-4">
                      By submitting this form, you agree to our privacy policy and terms of service.
                    </p>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
