import Link from "next/link"
import { Button } from "@/components/ui/button"
import ParticleBackground from "@/components/particle-background"
import { Play, Palette, Zap } from "lucide-react"

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <ParticleBackground />

        <div className="content-overlay container mx-auto px-4 text-center">
          <div className="max-w-4xl mx-auto space-y-8">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight animate-fade-in-up">
              Where Motion Meets <span className="gradient-text">Imagination</span>
            </h1>

            <p className="text-lg md:text-xl text-[#9ca3af] max-w-2xl mx-auto leading-relaxed animate-fade-in-up animate-stagger-1">
              Transform your creative vision into powerful visual experiences that captivate and convert
            </p>

            <p className="text-base text-[#9ca3af] max-w-3xl mx-auto animate-fade-in-up animate-stagger-2">
              At Tamotion, we blend cutting-edge motion design with artistic precision to deliver visual content that
              doesn't just look stunning—it drives results. From cinematic video editing to dynamic logo animations, we
              turn your ideas into unforgettable experiences.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-fade-in-up animate-stagger-3">
              <Link href="/services">
                <Button className="bg-gradient-to-r from-[#dc2626] to-[#b91c1c] hover:from-[#b91c1c] hover:to-[#7f1d1d] text-white px-8 py-3 text-lg font-semibold rounded-md transition-all duration-300 hover:scale-105 red-glow">
                  View Our Services
                </Button>
              </Link>
              <Link href="/contact">
                <Button
                  variant="outline"
                  className="border-[#dc2626] text-[#dc2626] hover:bg-[#dc2626] hover:text-white px-8 py-3 text-lg font-semibold rounded-md transition-all duration-300 hover:scale-105 bg-transparent"
                >
                  Get Quote
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-[#dc2626] rounded-full flex justify-center">
            <div className="w-1 h-3 bg-[#dc2626] rounded-full mt-2 pulse-red"></div>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-20 bg-[#1a1a1a]">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              Our <span className="gradient-text">Creative Services</span>
            </h2>
            <p className="text-[#9ca3af] text-lg max-w-2xl mx-auto">
              From concept to completion, we deliver premium visual content that elevates your brand
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Visual Design */}
            <div className="bg-[#0a0a0a] p-8 rounded-lg border border-[#374151]/20 card-hover group">
              <div className="text-[#dc2626] mb-6 group-hover:scale-110 transition-transform">
                <Palette size={48} />
              </div>
              <h3 className="text-xl font-semibold mb-4 text-white">Visual Design</h3>
              <p className="text-[#9ca3af] mb-6">
                Professional photo editing and visual design solutions that bring your creative vision to life with
                precision and artistry.
              </p>
              <Link
                href="/services#visual-design"
                className="text-[#dc2626] hover:text-[#b91c1c] font-medium transition-colors"
              >
                Learn More →
              </Link>
            </div>

            {/* Motion Editing */}
            <div className="bg-[#0a0a0a] p-8 rounded-lg border border-[#374151]/20 card-hover group">
              <div className="text-[#dc2626] mb-6 group-hover:scale-110 transition-transform">
                <Play size={48} />
              </div>
              <h3 className="text-xl font-semibold mb-4 text-white">Motion Editing</h3>
              <p className="text-[#9ca3af] mb-6">
                Dynamic video editing with cinematic precision, from corporate promos to social media content that
                captivates audiences.
              </p>
              <Link
                href="/services#motion-editing"
                className="text-[#dc2626] hover:text-[#b91c1c] font-medium transition-colors"
              >
                Learn More →
              </Link>
            </div>

            {/* Logo & Branding */}
            <div className="bg-[#0a0a0a] p-8 rounded-lg border border-[#374151]/20 card-hover group">
              <div className="text-[#dc2626] mb-6 group-hover:scale-110 transition-transform">
                <Zap size={48} />
              </div>
              <h3 className="text-xl font-semibold mb-4 text-white">Logo & Branding</h3>
              <p className="text-[#9ca3af] mb-6">
                Custom logos and vector art that define your brand identity with memorable, scalable designs that work
                everywhere.
              </p>
              <Link
                href="/services#logo-design"
                className="text-[#dc2626] hover:text-[#b91c1c] font-medium transition-colors"
              >
                Learn More →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* About Preview */}
      <section className="py-20 bg-[#0a0a0a]">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Innovation in <span className="gradient-text">Motion</span>
              </h2>
              <p className="text-[#9ca3af] text-lg mb-6">
                At Tamotion, we turn imagination into impactful visuals. From motion graphics to cinematic edits, we
                simplify complex ideas into powerful visual stories.
              </p>
              <p className="text-[#9ca3af] mb-8">
                Our work blends creativity with precision — delivering content that's bold, meaningful, and designed to
                move your audience.
              </p>
              <Link href="/about">
                <Button className="bg-[#dc2626] hover:bg-[#b91c1c] text-white px-6 py-3 rounded-md transition-all duration-300 hover:scale-105">
                  Learn Our Story
                </Button>
              </Link>
            </div>
            <div className="relative">
              <div className="bg-gradient-to-br from-[#dc2626]/20 to-[#b91c1c]/20 rounded-lg p-8 backdrop-blur-sm border border-[#dc2626]/20">
                <div className="space-y-4">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-[#dc2626] rounded-full flex items-center justify-center">
                      <span className="text-white font-bold">1</span>
                    </div>
                    <div>
                      <h4 className="font-semibold text-white">Discovery & Brief</h4>
                      <p className="text-[#9ca3af] text-sm">Understanding your vision</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-[#dc2626] rounded-full flex items-center justify-center">
                      <span className="text-white font-bold">2</span>
                    </div>
                    <div>
                      <h4 className="font-semibold text-white">Concept & Design</h4>
                      <p className="text-[#9ca3af] text-sm">Creative development</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-[#dc2626] rounded-full flex items-center justify-center">
                      <span className="text-white font-bold">3</span>
                    </div>
                    <div>
                      <h4 className="font-semibold text-white">Production & Delivery</h4>
                      <p className="text-[#9ca3af] text-sm">Flawless execution</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-[#1a1a1a]">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Transform Your <span className="gradient-text">Vision</span>?
          </h2>
          <p className="text-[#9ca3af] text-lg mb-8 max-w-2xl mx-auto">
            Let's create something extraordinary together. Get in touch for a personalized quote and bring your creative
            ideas to life.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button className="bg-gradient-to-r from-[#dc2626] to-[#b91c1c] hover:from-[#b91c1c] hover:to-[#7f1d1d] text-white px-8 py-3 text-lg font-semibold rounded-md transition-all duration-300 hover:scale-105 red-glow">
                Get Started Today
              </Button>
            </Link>
            <Link href="/portfolio">
              <Button
                variant="outline"
                className="border-[#dc2626] text-[#dc2626] hover:bg-[#dc2626] hover:text-white px-8 py-3 text-lg font-semibold rounded-md transition-all duration-300 hover:scale-105 bg-transparent"
              >
                View Portfolio
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
