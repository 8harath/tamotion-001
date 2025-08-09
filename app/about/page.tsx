import { Target, Users, Award, Lightbulb } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function AboutPage() {
  return (
    <div className="min-h-screen pt-[70px]">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-b from-[#0a0a0a] to-[#1a1a1a]">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Innovation in <span className="gradient-text">Motion</span>
          </h1>
          <p className="text-[#9ca3af] text-lg max-w-3xl mx-auto">
            At Tamotion, we turn imagination into impactful visuals. From motion graphics to cinematic edits, we
            simplify complex ideas into powerful visual stories.
          </p>
        </div>
      </section>

      {/* Brand Story */}
      <section className="py-20 bg-[#1a1a1a]">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6 text-white">Our Story</h2>
              <p className="text-[#9ca3af] text-lg mb-6">
                At Tamotion, we turn imagination into impactful visuals. From motion graphics to cinematic edits, we
                simplify complex ideas into powerful visual stories that resonate with audiences and drive results.
              </p>
              <p className="text-[#9ca3af] mb-6">
                Our work blends creativity with precision — delivering content that's bold, meaningful, and designed to
                move your audience. We believe that every frame tells a story, and every story deserves to be told
                beautifully.
              </p>
              <p className="text-[#9ca3af] mb-8">
                With a strong foundation in design and motion, our mission is to elevate every brand, creator, and idea
                through elegant visual experiences that leave lasting impressions.
              </p>
              <Link href="/contact">
                <Button className="bg-[#dc2626] hover:bg-[#b91c1c] text-white px-6 py-3 rounded-md transition-all duration-300 hover:scale-105">
                  Work With Us
                </Button>
              </Link>
            </div>
            <div className="relative">
              <div className="bg-gradient-to-br from-[#dc2626]/20 to-[#b91c1c]/20 rounded-lg p-8 backdrop-blur-sm border border-[#dc2626]/20">
                <div className="grid grid-cols-2 gap-6">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-[#dc2626] mb-2">500+</div>
                    <div className="text-[#9ca3af] text-sm">Projects Completed</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-[#dc2626] mb-2">100+</div>
                    <div className="text-[#9ca3af] text-sm">Happy Clients</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-[#dc2626] mb-2">5+</div>
                    <div className="text-[#9ca3af] text-sm">Years Experience</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-[#dc2626] mb-2">24/7</div>
                    <div className="text-[#9ca3af] text-sm">Support Available</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-[#0a0a0a]">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Our <span className="gradient-text">Values</span>
            </h2>
            <p className="text-[#9ca3af] text-lg max-w-2xl mx-auto">
              The principles that guide our creative process and client relationships
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-[#dc2626] to-[#b91c1c] rounded-full flex items-center justify-center mx-auto mb-6">
                <Lightbulb className="text-white" size={32} />
              </div>
              <h3 className="text-xl font-semibold mb-4 text-white">Innovation</h3>
              <p className="text-[#9ca3af] text-sm">
                We push creative boundaries and embrace new technologies to deliver cutting-edge visual solutions.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-[#dc2626] to-[#b91c1c] rounded-full flex items-center justify-center mx-auto mb-6">
                <Target className="text-white" size={32} />
              </div>
              <h3 className="text-xl font-semibold mb-4 text-white">Precision</h3>
              <p className="text-[#9ca3af] text-sm">
                Every pixel, every frame, every detail is crafted with meticulous attention to achieve perfection.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-[#dc2626] to-[#b91c1c] rounded-full flex items-center justify-center mx-auto mb-6">
                <Users className="text-white" size={32} />
              </div>
              <h3 className="text-xl font-semibold mb-4 text-white">Collaboration</h3>
              <p className="text-[#9ca3af] text-sm">
                We work closely with our clients, ensuring their vision is at the heart of every creative decision.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-[#dc2626] to-[#b91c1c] rounded-full flex items-center justify-center mx-auto mb-6">
                <Award className="text-white" size={32} />
              </div>
              <h3 className="text-xl font-semibold mb-4 text-white">Excellence</h3>
              <p className="text-[#9ca3af] text-sm">
                We strive for excellence in every project, delivering results that exceed expectations.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Process Deep Dive */}
      <section className="py-20 bg-[#1a1a1a]">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Our Creative <span className="gradient-text">Process</span>
            </h2>
            <p className="text-[#9ca3af] text-lg max-w-2xl mx-auto">
              A proven methodology that ensures exceptional results and client satisfaction
            </p>
          </div>

          <div className="space-y-12">
            {/* Step 1 */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div>
                <div className="flex items-center mb-6">
                  <div className="w-12 h-12 bg-[#dc2626] rounded-full flex items-center justify-center mr-4">
                    <span className="text-white font-bold">1</span>
                  </div>
                  <h3 className="text-2xl font-semibold text-white">Discovery & Brief</h3>
                </div>
                <p className="text-[#9ca3af] mb-4">
                  We begin every project with a comprehensive discovery phase, understanding your goals, target
                  audience, and creative vision.
                </p>
                <ul className="space-y-2">
                  <li className="flex items-center text-[#9ca3af] text-sm">
                    <div className="w-2 h-2 bg-[#dc2626] rounded-full mr-3"></div>
                    Initial consultation and project assessment
                  </li>
                  <li className="flex items-center text-[#9ca3af] text-sm">
                    <div className="w-2 h-2 bg-[#dc2626] rounded-full mr-3"></div>
                    Requirements gathering and scope definition
                  </li>
                  <li className="flex items-center text-[#9ca3af] text-sm">
                    <div className="w-2 h-2 bg-[#dc2626] rounded-full mr-3"></div>
                    Creative brief development and approval
                  </li>
                </ul>
              </div>
              <div className="bg-[#0a0a0a] p-8 rounded-lg border border-[#374151]/20">
                <div className="text-center">
                  <div className="text-4xl mb-4">🎯</div>
                  <h4 className="text-lg font-semibold text-white mb-2">Strategic Planning</h4>
                  <p className="text-[#9ca3af] text-sm">
                    Every great project starts with understanding the 'why' behind your vision.
                  </p>
                </div>
              </div>
            </div>

            {/* Step 2 */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div className="order-2 lg:order-1 bg-[#0a0a0a] p-8 rounded-lg border border-[#374151]/20">
                <div className="text-center">
                  <div className="text-4xl mb-4">🎨</div>
                  <h4 className="text-lg font-semibold text-white mb-2">Creative Development</h4>
                  <p className="text-[#9ca3af] text-sm">
                    Where ideas transform into visual concepts through iterative design and feedback.
                  </p>
                </div>
              </div>
              <div className="order-1 lg:order-2">
                <div className="flex items-center mb-6">
                  <div className="w-12 h-12 bg-[#dc2626] rounded-full flex items-center justify-center mr-4">
                    <span className="text-white font-bold">2</span>
                  </div>
                  <h3 className="text-2xl font-semibold text-white">Concept & Design</h3>
                </div>
                <p className="text-[#9ca3af] mb-4">
                  Our creative team develops initial concepts, incorporating your feedback to refine and perfect the
                  design direction.
                </p>
                <ul className="space-y-2">
                  <li className="flex items-center text-[#9ca3af] text-sm">
                    <div className="w-2 h-2 bg-[#dc2626] rounded-full mr-3"></div>
                    Initial concept creation and mood boards
                  </li>
                  <li className="flex items-center text-[#9ca3af] text-sm">
                    <div className="w-2 h-2 bg-[#dc2626] rounded-full mr-3"></div>
                    Client feedback incorporation and iterations
                  </li>
                  <li className="flex items-center text-[#9ca3af] text-sm">
                    <div className="w-2 h-2 bg-[#dc2626] rounded-full mr-3"></div>
                    Design refinement and final approval
                  </li>
                </ul>
              </div>
            </div>

            {/* Step 3 */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div>
                <div className="flex items-center mb-6">
                  <div className="w-12 h-12 bg-[#dc2626] rounded-full flex items-center justify-center mr-4">
                    <span className="text-white font-bold">3</span>
                  </div>
                  <h3 className="text-2xl font-semibold text-white">Production & Delivery</h3>
                </div>
                <p className="text-[#9ca3af] mb-4">
                  With approved concepts, we move into full production, maintaining quality standards and keeping you
                  updated throughout.
                </p>
                <ul className="space-y-2">
                  <li className="flex items-center text-[#9ca3af] text-sm">
                    <div className="w-2 h-2 bg-[#dc2626] rounded-full mr-3"></div>
                    High-quality asset creation and production
                  </li>
                  <li className="flex items-center text-[#9ca3af] text-sm">
                    <div className="w-2 h-2 bg-[#dc2626] rounded-full mr-3"></div>
                    Regular progress updates and milestones
                  </li>
                  <li className="flex items-center text-[#9ca3af] text-sm">
                    <div className="w-2 h-2 bg-[#dc2626] rounded-full mr-3"></div>
                    Final delivery preparation and optimization
                  </li>
                </ul>
              </div>
              <div className="bg-[#0a0a0a] p-8 rounded-lg border border-[#374151]/20">
                <div className="text-center">
                  <div className="text-4xl mb-4">⚡</div>
                  <h4 className="text-lg font-semibold text-white mb-2">Flawless Execution</h4>
                  <p className="text-[#9ca3af] text-sm">
                    Where creativity meets technical excellence to bring your vision to life.
                  </p>
                </div>
              </div>
            </div>

            {/* Step 4 */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div className="order-2 lg:order-1 bg-[#0a0a0a] p-8 rounded-lg border border-[#374151]/20">
                <div className="text-center">
                  <div className="text-4xl mb-4">🤝</div>
                  <h4 className="text-lg font-semibold text-white mb-2">Ongoing Partnership</h4>
                  <p className="text-[#9ca3af] text-sm">
                    Our relationship doesn't end at delivery - we're here for your continued success.
                  </p>
                </div>
              </div>
              <div className="order-1 lg:order-2">
                <div className="flex items-center mb-6">
                  <div className="w-12 h-12 bg-[#dc2626] rounded-full flex items-center justify-center mr-4">
                    <span className="text-white font-bold">4</span>
                  </div>
                  <h3 className="text-2xl font-semibold text-white">Support & Revision</h3>
                </div>
                <p className="text-[#9ca3af] mb-4">
                  We provide comprehensive support during the review period, implementing revisions and ensuring your
                  complete satisfaction.
                </p>
                <ul className="space-y-2">
                  <li className="flex items-center text-[#9ca3af] text-sm">
                    <div className="w-2 h-2 bg-[#dc2626] rounded-full mr-3"></div>
                    Dedicated client review period
                  </li>
                  <li className="flex items-center text-[#9ca3af] text-sm">
                    <div className="w-2 h-2 bg-[#dc2626] rounded-full mr-3"></div>
                    Revision implementation and refinements
                  </li>
                  <li className="flex items-center text-[#9ca3af] text-sm">
                    <div className="w-2 h-2 bg-[#dc2626] rounded-full mr-3"></div>
                    Final approval and project handoff
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-[#0a0a0a]">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Start Your <span className="gradient-text">Journey</span>?
          </h2>
          <p className="text-[#9ca3af] text-lg mb-8 max-w-2xl mx-auto">
            Let's discuss your project and discover how we can bring your creative vision to life with our proven
            process and expertise.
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
                View Our Work
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
