import Image from "next/image"
import { ExternalLink, Play } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function PortfolioPage() {
  return (
    <div className="min-h-screen pt-[70px]">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-b from-[#0a0a0a] to-[#1a1a1a]">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Our <span className="gradient-text">Portfolio</span>
          </h1>
          <p className="text-[#9ca3af] text-lg max-w-3xl mx-auto">
            Explore our curated collection of visual masterpieces. Each project represents our commitment to excellence
            and creative innovation.
          </p>
        </div>
      </section>

      {/* Logo Design Portfolio */}
      <section className="py-20 bg-[#1a1a1a]">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">
            Logo Design <span className="gradient-text">Showcase</span>
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Featured Example 1 */}
            <div className="bg-[#0a0a0a] rounded-lg overflow-hidden border border-[#374151]/20 card-hover">
              <div className="aspect-video bg-gradient-to-br from-blue-900 to-blue-600 flex items-center justify-center">
                <Image
                  src="/placeholder.svg?height=200&width=300"
                  alt="TechFlow Solutions Logo"
                  width={300}
                  height={200}
                  className="max-w-[200px] max-h-[120px] object-contain"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2 text-white">TechFlow Solutions</h3>
                <p className="text-[#dc2626] text-sm mb-3">Modern Tech Startup</p>
                <p className="text-[#9ca3af] text-sm mb-4">
                  Clean, modern logo combining technology aesthetics with professional trust. Features custom typography
                  and scalable icon system.
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  <span className="bg-[#374151] text-white text-xs px-2 py-1 rounded">Minimal</span>
                  <span className="bg-[#374151] text-white text-xs px-2 py-1 rounded">Geometric</span>
                  <span className="bg-[#374151] text-white text-xs px-2 py-1 rounded">Tech</span>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  className="border-[#dc2626] text-[#dc2626] hover:bg-[#dc2626] hover:text-white bg-transparent"
                >
                  <ExternalLink size={16} className="mr-2" />
                  View Details
                </Button>
              </div>
            </div>

            {/* Featured Example 2 */}
            <div className="bg-[#0a0a0a] rounded-lg overflow-hidden border border-[#374151]/20 card-hover">
              <div className="aspect-video bg-gradient-to-br from-green-800 to-green-600 flex items-center justify-center">
                <Image
                  src="/placeholder.svg?height=200&width=300"
                  alt="Verde Organic Logo"
                  width={300}
                  height={200}
                  className="max-w-[200px] max-h-[120px] object-contain"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2 text-white">Verde Organic</h3>
                <p className="text-[#dc2626] text-sm mb-3">Eco-Friendly Brand</p>
                <p className="text-[#9ca3af] text-sm mb-4">
                  Hand-crafted logo emphasizing natural elements and sustainability. Custom lettering with leaf
                  incorporation.
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  <span className="bg-[#374151] text-white text-xs px-2 py-1 rounded">Organic</span>
                  <span className="bg-[#374151] text-white text-xs px-2 py-1 rounded">Nature</span>
                  <span className="bg-[#374151] text-white text-xs px-2 py-1 rounded">Sustainable</span>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  className="border-[#dc2626] text-[#dc2626] hover:bg-[#dc2626] hover:text-white bg-transparent"
                >
                  <ExternalLink size={16} className="mr-2" />
                  View Details
                </Button>
              </div>
            </div>

            {/* Featured Example 3 */}
            <div className="bg-[#0a0a0a] rounded-lg overflow-hidden border border-[#374151]/20 card-hover">
              <div className="aspect-video bg-gradient-to-br from-yellow-600 to-yellow-800 flex items-center justify-center">
                <Image
                  src="/placeholder.svg?height=200&width=300"
                  alt="Apex Fitness Logo"
                  width={300}
                  height={200}
                  className="max-w-[200px] max-h-[120px] object-contain"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2 text-white">Apex Fitness</h3>
                <p className="text-[#dc2626] text-sm mb-3">Premium Gym Chain</p>
                <p className="text-[#9ca3af] text-sm mb-4">
                  Powerful logo design communicating strength and premium quality. Dynamic typography with custom icon
                  system.
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  <span className="bg-[#374151] text-white text-xs px-2 py-1 rounded">Bold</span>
                  <span className="bg-[#374151] text-white text-xs px-2 py-1 rounded">Athletic</span>
                  <span className="bg-[#374151] text-white text-xs px-2 py-1 rounded">Premium</span>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  className="border-[#dc2626] text-[#dc2626] hover:bg-[#dc2626] hover:text-white bg-transparent"
                >
                  <ExternalLink size={16} className="mr-2" />
                  View Details
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Video Editing Portfolio */}
      <section className="py-20 bg-[#0a0a0a]">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">
            Video Editing <span className="gradient-text">Excellence</span>
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Featured Example 1 */}
            <div className="bg-[#1a1a1a] rounded-lg overflow-hidden border border-[#374151]/20 card-hover">
              <div className="aspect-video bg-gradient-to-br from-blue-900 to-purple-900 flex items-center justify-center relative">
                <Image
                  src="/placeholder.svg?height=200&width=300"
                  alt="Corporate Promo Video"
                  width={300}
                  height={200}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                  <Play className="text-white" size={48} />
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2 text-white">Corporate Promo - Innovation Hub</h3>
                <p className="text-[#dc2626] text-sm mb-3">Cinematic Corporate Video</p>
                <p className="text-[#9ca3af] text-sm mb-4">
                  2-minute promotional video featuring drone footage, interviews, and custom animations. Professional
                  color grading and sound design.
                </p>
                <div className="flex justify-between items-center mb-4">
                  <span className="text-[#9ca3af] text-xs">Duration: 2:15</span>
                  <span className="text-[#9ca3af] text-xs">4K Resolution</span>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  className="border-[#dc2626] text-[#dc2626] hover:bg-[#dc2626] hover:text-white bg-transparent"
                >
                  <Play size={16} className="mr-2" />
                  Watch Preview
                </Button>
              </div>
            </div>

            {/* Featured Example 2 */}
            <div className="bg-[#1a1a1a] rounded-lg overflow-hidden border border-[#374151]/20 card-hover">
              <div className="aspect-video bg-gradient-to-br from-red-900 to-orange-900 flex items-center justify-center relative">
                <Image
                  src="/placeholder.svg?height=200&width=300"
                  alt="Product Launch Video"
                  width={300}
                  height={200}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                  <Play className="text-white" size={48} />
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2 text-white">Product Launch - Tech Gadget</h3>
                <p className="text-[#dc2626] text-sm mb-3">High-Energy Product Showcase</p>
                <p className="text-[#9ca3af] text-sm mb-4">
                  Dynamic product reveal with macro photography, smooth transitions, and synchronized music beats.
                  Premium visual effects.
                </p>
                <div className="flex justify-between items-center mb-4">
                  <span className="text-[#9ca3af] text-xs">Duration: 1:45</span>
                  <span className="text-[#9ca3af] text-xs">Slow Motion</span>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  className="border-[#dc2626] text-[#dc2626] hover:bg-[#dc2626] hover:text-white bg-transparent"
                >
                  <Play size={16} className="mr-2" />
                  Watch Preview
                </Button>
              </div>
            </div>

            {/* Featured Example 3 */}
            <div className="bg-[#1a1a1a] rounded-lg overflow-hidden border border-[#374151]/20 card-hover">
              <div className="aspect-video bg-gradient-to-br from-pink-900 to-purple-900 flex items-center justify-center relative">
                <Image
                  src="/placeholder.svg?height=200&width=300"
                  alt="Social Media Campaign"
                  width={300}
                  height={200}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                  <Play className="text-white" size={48} />
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2 text-white">Social Media Campaign - Fashion Brand</h3>
                <p className="text-[#dc2626] text-sm mb-3">Instagram Reels & TikTok Series</p>
                <p className="text-[#9ca3af] text-sm mb-4">
                  Trendy, fast-paced social content with beat-sync editing and style transitions. Optimized for mobile
                  consumption.
                </p>
                <div className="flex justify-between items-center mb-4">
                  <span className="text-[#9ca3af] text-xs">Duration: 30-60s</span>
                  <span className="text-[#9ca3af] text-xs">Vertical Format</span>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  className="border-[#dc2626] text-[#dc2626] hover:bg-[#dc2626] hover:text-white bg-transparent"
                >
                  <Play size={16} className="mr-2" />
                  Watch Preview
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Poster Design Portfolio */}
      <section className="py-20 bg-[#1a1a1a]">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">
            Poster Design <span className="gradient-text">Mastery</span>
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Featured Example 1 */}
            <div className="bg-[#0a0a0a] rounded-lg overflow-hidden border border-[#374151]/20 card-hover">
              <div className="aspect-[3/4] bg-gradient-to-br from-purple-900 via-pink-900 to-blue-900 flex items-center justify-center">
                <Image
                  src="/placeholder.svg?height=400&width=300"
                  alt="Music Festival Poster"
                  width={300}
                  height={400}
                  className="max-w-[250px] max-h-[350px] object-contain"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2 text-white">Music Festival - Electronic Dance Event</h3>
                <p className="text-[#dc2626] text-sm mb-3">Large-Format Event Poster</p>
                <p className="text-[#9ca3af] text-sm mb-4">
                  Vibrant poster design combining typography, abstract elements, and artist photography. Print and
                  digital optimization.
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  <span className="bg-[#374151] text-white text-xs px-2 py-1 rounded">24x36"</span>
                  <span className="bg-[#374151] text-white text-xs px-2 py-1 rounded">CMYK</span>
                  <span className="bg-[#374151] text-white text-xs px-2 py-1 rounded">High Energy</span>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  className="border-[#dc2626] text-[#dc2626] hover:bg-[#dc2626] hover:text-white bg-transparent"
                >
                  <ExternalLink size={16} className="mr-2" />
                  View Full Size
                </Button>
              </div>
            </div>

            {/* Featured Example 2 */}
            <div className="bg-[#0a0a0a] rounded-lg overflow-hidden border border-[#374151]/20 card-hover">
              <div className="aspect-[3/4] bg-gradient-to-br from-blue-900 to-gray-800 flex items-center justify-center">
                <Image
                  src="/placeholder.svg?height=400&width=300"
                  alt="Corporate Conference Poster"
                  width={300}
                  height={400}
                  className="max-w-[250px] max-h-[350px] object-contain"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2 text-white">Corporate Conference - Business Summit</h3>
                <p className="text-[#dc2626] text-sm mb-3">Professional Event Marketing</p>
                <p className="text-[#9ca3af] text-sm mb-4">
                  Sophisticated poster series for multi-day business conference. Clean design with information hierarchy
                  and brand consistency.
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  <span className="bg-[#374151] text-white text-xs px-2 py-1 rounded">Multiple Sizes</span>
                  <span className="bg-[#374151] text-white text-xs px-2 py-1 rounded">Corporate</span>
                  <span className="bg-[#374151] text-white text-xs px-2 py-1 rounded">Professional</span>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  className="border-[#dc2626] text-[#dc2626] hover:bg-[#dc2626] hover:text-white bg-transparent"
                >
                  <ExternalLink size={16} className="mr-2" />
                  View Full Size
                </Button>
              </div>
            </div>

            {/* Featured Example 3 */}
            <div className="bg-[#0a0a0a] rounded-lg overflow-hidden border border-[#374151]/20 card-hover">
              <div className="aspect-[3/4] bg-gradient-to-br from-orange-900 to-red-900 flex items-center justify-center">
                <Image
                  src="/placeholder.svg?height=400&width=300"
                  alt="Movie Premiere Poster"
                  width={300}
                  height={400}
                  className="max-w-[250px] max-h-[350px] object-contain"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2 text-white">Movie Premiere - Independent Film</h3>
                <p className="text-[#dc2626] text-sm mb-3">Cinematic Movie Poster</p>
                <p className="text-[#9ca3af] text-sm mb-4">
                  Atmospheric poster design capturing film's mood and genre. Custom typography treatment and photo
                  manipulation.
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  <span className="bg-[#374151] text-white text-xs px-2 py-1 rounded">Theater Standard</span>
                  <span className="bg-[#374151] text-white text-xs px-2 py-1 rounded">Cinematic</span>
                  <span className="bg-[#374151] text-white text-xs px-2 py-1 rounded">Mysterious</span>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  className="border-[#dc2626] text-[#dc2626] hover:bg-[#dc2626] hover:text-white bg-transparent"
                >
                  <ExternalLink size={16} className="mr-2" />
                  View Full Size
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-[#0a0a0a]">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Create Your <span className="gradient-text">Masterpiece</span>?
          </h2>
          <p className="text-[#9ca3af] text-lg mb-8 max-w-2xl mx-auto">
            Let's bring your vision to life with the same attention to detail and creative excellence showcased in our
            portfolio.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button className="bg-gradient-to-r from-[#dc2626] to-[#b91c1c] hover:from-[#b91c1c] hover:to-[#7f1d1d] text-white px-8 py-3 text-lg font-semibold rounded-md transition-all duration-300 hover:scale-105 red-glow">
              Start Your Project
            </Button>
            <Button
              variant="outline"
              className="border-[#dc2626] text-[#dc2626] hover:bg-[#dc2626] hover:text-white px-8 py-3 text-lg font-semibold rounded-md transition-all duration-300 hover:scale-105 bg-transparent"
            >
              Get Custom Quote
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
