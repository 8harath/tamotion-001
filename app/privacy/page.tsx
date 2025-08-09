export default function PrivacyPage() {
  return (
    <div className="min-h-screen pt-[70px]">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-b from-[#0a0a0a] to-[#1a1a1a]">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Privacy <span className="gradient-text">Policy</span>
          </h1>
          <p className="text-[#9ca3af] text-lg max-w-3xl mx-auto">
            Your privacy is important to us. This policy explains how we collect, use, and protect your information.
          </p>
        </div>
      </section>

      {/* Privacy Content */}
      <section className="py-20 bg-[#1a1a1a]">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="prose prose-invert max-w-none">
            <div className="space-y-8">
              <div>
                <h2 className="text-2xl font-bold text-white mb-4">Information We Collect</h2>
                <p className="text-[#9ca3af] mb-4">
                  When you contact us through our website, we may collect the following information:
                </p>
                <ul className="list-disc list-inside text-[#9ca3af] space-y-2 ml-4">
                  <li>Name and contact information (email, phone number)</li>
                  <li>Company or organization details</li>
                  <li>Project requirements and preferences</li>
                  <li>Files and references you choose to share</li>
                  <li>Communication history and project details</li>
                </ul>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-white mb-4">How We Use Your Information</h2>
                <p className="text-[#9ca3af] mb-4">We use the information you provide to:</p>
                <ul className="list-disc list-inside text-[#9ca3af] space-y-2 ml-4">
                  <li>Respond to your inquiries and provide quotes</li>
                  <li>Deliver the creative services you request</li>
                  <li>Communicate about your projects and updates</li>
                  <li>Improve our services and customer experience</li>
                  <li>Send occasional updates about our services (with your consent)</li>
                </ul>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-white mb-4">Information Protection</h2>
                <p className="text-[#9ca3af] mb-4">
                  We implement appropriate security measures to protect your personal information:
                </p>
                <ul className="list-disc list-inside text-[#9ca3af] space-y-2 ml-4">
                  <li>Secure data transmission using SSL encryption</li>
                  <li>Limited access to personal information on a need-to-know basis</li>
                  <li>Regular security assessments and updates</li>
                  <li>Secure file storage and handling procedures</li>
                </ul>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-white mb-4">Information Sharing</h2>
                <p className="text-[#9ca3af] mb-4">
                  We do not sell, trade, or rent your personal information to third parties. We may share information
                  only in the following circumstances:
                </p>
                <ul className="list-disc list-inside text-[#9ca3af] space-y-2 ml-4">
                  <li>With your explicit consent</li>
                  <li>To comply with legal requirements</li>
                  <li>To protect our rights and safety</li>
                  <li>
                    With trusted service providers who assist in our operations (under strict confidentiality
                    agreements)
                  </li>
                </ul>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-white mb-4">Your Rights</h2>
                <p className="text-[#9ca3af] mb-4">You have the right to:</p>
                <ul className="list-disc list-inside text-[#9ca3af] space-y-2 ml-4">
                  <li>Access the personal information we hold about you</li>
                  <li>Request corrections to your personal information</li>
                  <li>Request deletion of your personal information</li>
                  <li>Opt-out of marketing communications</li>
                  <li>File a complaint about our privacy practices</li>
                </ul>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-white mb-4">Cookies and Tracking</h2>
                <p className="text-[#9ca3af] mb-4">
                  Our website may use cookies and similar technologies to enhance your browsing experience. These help
                  us:
                </p>
                <ul className="list-disc list-inside text-[#9ca3af] space-y-2 ml-4">
                  <li>Remember your preferences and settings</li>
                  <li>Analyze website traffic and usage patterns</li>
                  <li>Improve website functionality and performance</li>
                  <li>Provide personalized content and recommendations</li>
                </ul>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-white mb-4">Contact Us</h2>
                <p className="text-[#9ca3af] mb-4">
                  If you have questions about this Privacy Policy or how we handle your information, please contact us:
                </p>
                <div className="bg-[#0a0a0a] p-6 rounded-lg border border-[#374151]/20">
                  <p className="text-white mb-2">
                    <strong>Email:</strong> privacy@tamotion.com
                  </p>
                  <p className="text-white mb-2">
                    <strong>Response Time:</strong> Within 48 hours
                  </p>
                  <p className="text-[#9ca3af] text-sm">
                    We are committed to addressing your privacy concerns promptly and transparently.
                  </p>
                </div>
              </div>

              <div className="border-t border-[#374151]/20 pt-8">
                <p className="text-[#9ca3af] text-sm">
                  <strong>Last Updated:</strong> {new Date().toLocaleDateString()}
                  <br />
                  This Privacy Policy may be updated periodically. We will notify you of any significant changes.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
