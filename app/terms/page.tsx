export default function TermsPage() {
  return (
    <div className="min-h-screen pt-[70px]">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-b from-[#0a0a0a] to-[#1a1a1a]">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Terms of <span className="gradient-text">Service</span>
          </h1>
          <p className="text-[#9ca3af] text-lg max-w-3xl mx-auto">
            Please read these terms carefully before using our services. They govern our working relationship and
            project delivery.
          </p>
        </div>
      </section>

      {/* Terms Content */}
      <section className="py-20 bg-[#1a1a1a]">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="prose prose-invert max-w-none">
            <div className="space-y-8">
              <div>
                <h2 className="text-2xl font-bold text-white mb-4">Service Agreement</h2>
                <p className="text-[#9ca3af] mb-4">
                  By engaging Tamotion for creative services, you agree to these terms and conditions. Our services
                  include:
                </p>
                <ul className="list-disc list-inside text-[#9ca3af] space-y-2 ml-4">
                  <li>Visual design and photo editing services</li>
                  <li>Motion graphics and video editing</li>
                  <li>Logo design and vector art creation</li>
                  <li>Brand identity development</li>
                  <li>Custom creative solutions as agreed upon</li>
                </ul>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-white mb-4">Project Process</h2>
                <div className="space-y-4">
                  <div>
                    <h3 className="text-lg font-semibold text-[#dc2626] mb-2">1. Discovery & Brief</h3>
                    <p className="text-[#9ca3af]">
                      Initial consultation to understand project requirements, timeline, and budget. A detailed brief
                      will be created and approved before work begins.
                    </p>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-[#dc2626] mb-2">2. Concept Development</h3>
                    <p className="text-[#9ca3af]">
                      We create initial concepts based on the approved brief. Client feedback is incorporated through
                      structured revision rounds.
                    </p>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-[#dc2626] mb-2">3. Production & Delivery</h3>
                    <p className="text-[#9ca3af]">
                      Final production begins after concept approval. Regular updates are provided, and final files are
                      delivered in agreed formats.
                    </p>
                  </div>
                </div>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-white mb-4">Payment Terms</h2>
                <ul className="list-disc list-inside text-[#9ca3af] space-y-2 ml-4">
                  <li>50% deposit required before project commencement</li>
                  <li>Remaining balance due upon project completion</li>
                  <li>Payment terms: Net 15 days from invoice date</li>
                  <li>Late payments may incur additional fees</li>
                  <li>All prices quoted are in USD unless otherwise specified</li>
                  <li>Rush delivery may incur additional charges (25-50% surcharge)</li>
                </ul>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-white mb-4">Revisions & Changes</h2>
                <p className="text-[#9ca3af] mb-4">
                  Our revision policy ensures project satisfaction while maintaining efficiency:
                </p>
                <ul className="list-disc list-inside text-[#9ca3af] space-y-2 ml-4">
                  <li>Up to 3 revision rounds included in base pricing</li>
                  <li>Additional revisions charged at hourly rate</li>
                  <li>Major scope changes require new project agreement</li>
                  <li>Revisions must be requested within 7 days of delivery</li>
                  <li>All revision requests should be consolidated and clearly specified</li>
                </ul>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-white mb-4">Intellectual Property</h2>
                <div className="space-y-4">
                  <div>
                    <h3 className="text-lg font-semibold text-[#dc2626] mb-2">Client Rights</h3>
                    <p className="text-[#9ca3af]">
                      Upon full payment, clients receive full commercial rights to the final delivered work. This
                      includes the right to use, modify, and distribute the work for business purposes.
                    </p>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-[#dc2626] mb-2">Tamotion Rights</h3>
                    <p className="text-[#9ca3af]">
                      We retain the right to showcase completed work in our portfolio and marketing materials unless
                      otherwise agreed. Source files and working documents remain our property unless specifically
                      purchased.
                    </p>
                  </div>
                </div>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-white mb-4">Delivery & Timeline</h2>
                <ul className="list-disc list-inside text-[#9ca3af] space-y-2 ml-4">
                  <li>Project timelines are estimates based on current workload</li>
                  <li>Delays in client feedback may extend delivery dates</li>
                  <li>Rush projects available with additional fees</li>
                  <li>Final files delivered in agreed formats via secure transfer</li>
                  <li>Backup copies maintained for 90 days post-delivery</li>
                </ul>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-white mb-4">Cancellation Policy</h2>
                <p className="text-[#9ca3af] mb-4">Project cancellation terms:</p>
                <ul className="list-disc list-inside text-[#9ca3af] space-y-2 ml-4">
                  <li>Cancellation before work begins: Full refund minus 10% processing fee</li>
                  <li>Cancellation during concept phase: 50% refund of total project cost</li>
                  <li>Cancellation during production: Payment for completed work plus 25% of remaining balance</li>
                  <li>No refunds after final delivery and approval</li>
                </ul>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-white mb-4">Limitation of Liability</h2>
                <p className="text-[#9ca3af] mb-4">
                  Our liability is limited to the total amount paid for services. We are not responsible for:
                </p>
                <ul className="list-disc list-inside text-[#9ca3af] space-y-2 ml-4">
                  <li>Indirect or consequential damages</li>
                  <li>Loss of profits or business opportunities</li>
                  <li>Third-party claims related to delivered work</li>
                  <li>Technical issues beyond our control</li>
                </ul>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-white mb-4">Contact Information</h2>
                <p className="text-[#9ca3af] mb-4">For questions about these terms or to discuss your project:</p>
                <div className="bg-[#0a0a0a] p-6 rounded-lg border border-[#374151]/20">
                  <p className="text-white mb-2">
                    <strong>Email:</strong> hello@tamotion.com
                  </p>
                  <p className="text-white mb-2">
                    <strong>Business Hours:</strong> Monday - Friday, 9 AM - 6 PM IST
                  </p>
                  <p className="text-white mb-2">
                    <strong>Response Time:</strong> Within 24 hours
                  </p>
                  <p className="text-[#9ca3af] text-sm">
                    We're here to ensure a smooth and successful creative partnership.
                  </p>
                </div>
              </div>

              <div className="border-t border-[#374151]/20 pt-8">
                <p className="text-[#9ca3af] text-sm">
                  <strong>Last Updated:</strong> {new Date().toLocaleDateString()}
                  <br />
                  These terms may be updated to reflect changes in our services or legal requirements. Clients will be
                  notified of significant changes.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
