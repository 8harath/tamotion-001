import { Check, Star, Zap, Play, Palette, Layers } from "lucide-react"

export default function ServicesPage() {
  return (
    <div className="min-h-screen pt-[70px]">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-b from-[#0a0a0a] to-[#1a1a1a]">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Our <span className="gradient-text">Services</span>
          </h1>
          <p className="text-[#9ca3af] text-lg max-w-3xl mx-auto">
            Comprehensive creative solutions from concept to completion. We deliver premium visual content that elevates
            your brand and engages your audience.
          </p>
        </div>
      </section>

      {/* Visual Design Services */}
      <section id="visual-design" className="py-20 bg-[#1a1a1a]">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex items-center mb-6">
                <Palette className="text-[#dc2626] mr-4" size={32} />
                <h2 className="text-3xl md:text-4xl font-bold">Visual Design</h2>
              </div>
              <p className="text-[#9ca3af] text-lg mb-8">
                Professional photo editing and visual design solutions that bring your creative vision to life with
                precision and artistry.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                <div className="flex items-center space-x-3">
                  <Check className="text-[#dc2626] flex-shrink-0" size={20} />
                  <span className="text-white">Quick turnaround times</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Check className="text-[#dc2626] flex-shrink-0" size={20} />
                  <span className="text-white">Unlimited revisions</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Check className="text-[#dc2626] flex-shrink-0" size={20} />
                  <span className="text-white">High-resolution delivery</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Check className="text-[#dc2626] flex-shrink-0" size={20} />
                  <span className="text-white">Raw file processing</span>
                </div>
              </div>
            </div>

            <div className="bg-[#0a0a0a] p-8 rounded-lg border border-[#374151]/20">
              <h3 className="text-xl font-semibold mb-6 text-white">Visual Design Services</h3>
              <div className="space-y-4">
                {[
                  "Basic Photo Editing - Essential corrections and enhancements",
                  "Advanced Retouching - Professional skin retouching and detail work",
                  "Background Removal & Replacement - Seamless background manipulation",
                  "Photo Manipulation & Compositing - Creative visual compositions",
                  "Color Grading & Filters - Mood and atmosphere enhancement",
                  "Portrait & Fashion Editing - Magazine-quality portrait work",
                  "E-commerce & Product Editing - Sales-focused product imagery",
                  "Wedding & Event Photo Editing - Memorable moment enhancement",
                  "Photo Restoration & Enhancement - Bringing old photos back to life",
                  "Social Media Image Edits - Platform-optimized visual content",
                  "Creative & Conceptual Edits - Artistic vision realization",
                ].map((service, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <Star className="text-[#dc2626] flex-shrink-0 mt-1" size={16} />
                    <span className="text-[#9ca3af] text-sm">{service}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Motion Editing Services */}
      <section id="motion-editing" className="py-20 bg-[#0a0a0a]">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1 bg-[#1a1a1a] p-8 rounded-lg border border-[#374151]/20">
              <h3 className="text-xl font-semibold mb-6 text-white">Motion Editing Categories</h3>

              <div className="space-y-6">
                <div>
                  <h4 className="text-[#dc2626] font-medium mb-3">Basic Video Production</h4>
                  <ul className="space-y-2">
                    <li className="text-[#9ca3af] text-sm">• Basic Video Cutting & Trimming</li>
                    <li className="text-[#9ca3af] text-sm">• Color Grading & Correction</li>
                    <li className="text-[#9ca3af] text-sm">• Sound Design & Audio Sync</li>
                  </ul>
                </div>

                <div>
                  <h4 className="text-[#dc2626] font-medium mb-3">Advanced Motion Graphics</h4>
                  <ul className="space-y-2">
                    <li className="text-[#9ca3af] text-sm">• Motion Graphics & Animation</li>
                    <li className="text-[#9ca3af] text-sm">• Text & Title Animation</li>
                    <li className="text-[#9ca3af] text-sm">• Logo Intro & Outro Animation</li>
                  </ul>
                </div>

                <div>
                  <h4 className="text-[#dc2626] font-medium mb-3">Specialized Video Work</h4>
                  <ul className="space-y-2">
                    <li className="text-[#9ca3af] text-sm">• Cinematic Video Editing</li>
                    <li className="text-[#9ca3af] text-sm">• Green Screen & VFX</li>
                    <li className="text-[#9ca3af] text-sm">• Social Media Reels & Shorts</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="order-1 lg:order-2">
              <div className="flex items-center mb-6">
                <Play className="text-[#dc2626] mr-4" size={32} />
                <h2 className="text-3xl md:text-4xl font-bold">Motion Editing</h2>
              </div>
              <p className="text-[#9ca3af] text-lg mb-8">
                Dynamic video editing with cinematic precision. From corporate promos to social media content, we create
                videos that captivate and convert.
              </p>

              <div className="space-y-4 mb-8">
                <h4 className="text-white font-semibold">Additional Services:</h4>
                <div className="grid grid-cols-1 gap-2">
                  {[
                    "Corporate & Promo Videos",
                    "Music & Beat Sync Editing",
                    "Wedding & Event Video Editing",
                    "YouTube & Vlog Editing",
                    "Ad & Commercial Editing",
                    "Slow Motion & Speed Ramping",
                  ].map((service, index) => (
                    <div key={index} className="flex items-center space-x-3">
                      <Zap className="text-[#dc2626] flex-shrink-0" size={16} />
                      <span className="text-[#9ca3af] text-sm">{service}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Logo & Vector Design Services */}
      <section id="logo-design" className="py-20 bg-[#1a1a1a]">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center mb-6">
              <Layers className="text-[#dc2626] mr-4" size={32} />
              <h2 className="text-3xl md:text-4xl font-bold">Logo & Vector Design</h2>
            </div>
            <p className="text-[#9ca3af] text-lg max-w-3xl mx-auto">
              Custom logos and vector art that define your brand identity with memorable, scalable designs that work
              everywhere.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Logo Design Specialties */}
            <div className="bg-[#0a0a0a] p-8 rounded-lg border border-[#374151]/20">
              <h3 className="text-xl font-semibold mb-6 text-white">Logo Design Specialties</h3>
              <div className="space-y-4">
                {[
                  "Custom Logo Design",
                  "Business & Brand Logo Creation",
                  "Minimal & Modern Logos",
                  "3D & Gradient Logo Styles",
                  "Logo Redesign & Revamp",
                  "Mascot & Illustration Logos",
                  "Animated Logo Design",
                  "Monogram & Signature Logos",
                  "Typography-based Logos",
                  "Logo for Print & Digital Use",
                ].map((service, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-[#dc2626] rounded-full flex-shrink-0"></div>
                    <span className="text-[#9ca3af] text-sm">{service}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Vector Art Services */}
            <div className="bg-[#0a0a0a] p-8 rounded-lg border border-[#374151]/20">
              <h3 className="text-xl font-semibold mb-6 text-white">Vector Art Services</h3>
              <div className="space-y-4">
                {[
                  "Vector Tracing & Conversion",
                  "Custom Vector Illustrations",
                  "Cartoon & Character Vector Art",
                  "SVG & High-Resolution Vectors",
                  "T-shirt & Merchandise Vector Art",
                  "Icon Design & Icon Sets",
                  "Infographic Vector Elements",
                  "Pattern & Texture Vectors",
                  "Technical Illustration Vectors",
                  "Print-Ready Vector Artwork",
                ].map((service, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-[#dc2626] rounded-full flex-shrink-0"></div>
                    <span className="text-[#9ca3af] text-sm">{service}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-[#0a0a0a]">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Our <span className="gradient-text">Process</span>
            </h2>
            <p className="text-[#9ca3af] text-lg max-w-2xl mx-auto">
              A streamlined approach that ensures quality results and client satisfaction at every step.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                step: "01",
                title: "Discovery & Brief",
                description: "Initial consultation, project requirements gathering, and creative brief development.",
              },
              {
                step: "02",
                title: "Concept & Design",
                description: "Initial concept creation, client feedback incorporation, and design refinement.",
              },
              {
                step: "03",
                title: "Production & Delivery",
                description: "High-quality asset creation, progress updates, and final delivery preparation.",
              },
              {
                step: "04",
                title: "Support & Revision",
                description: "Client review period, revision implementation, and final approval process.",
              },
            ].map((item, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-[#dc2626] to-[#b91c1c] rounded-full flex items-center justify-center mx-auto mb-6">
                  <span className="text-white font-bold text-lg">{item.step}</span>
                </div>
                <h3 className="text-xl font-semibold mb-4 text-white">{item.title}</h3>
                <p className="text-[#9ca3af] text-sm">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
