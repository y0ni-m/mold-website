import { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Privacy Policy | FloridaMoldPro',
  description: 'Privacy Policy for FloridaMoldPro. Learn how we collect, use, and protect your personal information.',
};

export default function PrivacyPolicyPage() {
  return (
    <div>
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-sm shadow-sm z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/" className="flex items-center">
              <span className="text-2xl font-bold text-teal-600">FloridaMold</span>
              <span className="text-2xl font-light text-gray-600">Pro</span>
            </Link>
            <div className="hidden md:flex items-center space-x-8">
              <Link href="/services" className="text-gray-600 hover:text-teal-600 transition">Services</Link>
              <Link href="/locations" className="text-gray-600 hover:text-teal-600 transition">Locations</Link>
              <Link href="/blog" className="text-gray-600 hover:text-teal-600 transition">Blog</Link>
              <Link href="/#about" className="text-gray-600 hover:text-teal-600 transition">About</Link>
              <Link href="/#contact" className="text-gray-600 hover:text-teal-600 transition">Contact</Link>
              <a href="tel:9542310508" className="bg-teal-600 text-white px-4 py-2 rounded-lg hover:bg-teal-700 transition">
                Call Now
              </a>
            </div>
          </div>
        </div>
      </nav>

      <section className="bg-gradient-to-br from-teal-700 to-teal-900 text-white pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Privacy Policy</h1>
          <p className="text-teal-200">Last updated: February 10, 2026</p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 prose prose-slate max-w-none">
          <div className="space-y-8">
            <div>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">Introduction</h2>
              <p className="text-gray-600 leading-relaxed">
                FloridaMoldPro (&quot;we,&quot; &quot;our,&quot; or &quot;us&quot;) respects your privacy and is committed to protecting your personal information. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website or use our services.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">Information We Collect</h2>
              <p className="text-gray-600 leading-relaxed mb-3">We may collect the following types of information:</p>
              <ul className="list-disc pl-6 space-y-2 text-gray-600">
                <li><strong className="text-slate-900">Personal Information:</strong> Name, email address, phone number, property address, and other information you provide when requesting a quote, scheduling a service, or contacting us.</li>
                <li><strong className="text-slate-900">Usage Data:</strong> Information about how you interact with our website, including your IP address, browser type, pages visited, time spent on pages, and referring website.</li>
                <li><strong className="text-slate-900">Cookies and Tracking:</strong> We use cookies and similar technologies to enhance your browsing experience and analyze website traffic.</li>
                <li><strong className="text-slate-900">Communications:</strong> Records of your communications with us, including chat messages, emails, and phone calls.</li>
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">How We Use Your Information</h2>
              <p className="text-gray-600 leading-relaxed mb-3">We use the information we collect to:</p>
              <ul className="list-disc pl-6 space-y-2 text-gray-600">
                <li>Provide, maintain, and improve our mold remediation services</li>
                <li>Respond to your inquiries and service requests</li>
                <li>Schedule inspections, remediation, and other services</li>
                <li>Process insurance claims on your behalf</li>
                <li>Send you service updates, promotional materials, and other communications</li>
                <li>Analyze website usage to improve user experience</li>
                <li>Comply with legal obligations</li>
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">Information Sharing</h2>
              <p className="text-gray-600 leading-relaxed mb-3">We may share your information with:</p>
              <ul className="list-disc pl-6 space-y-2 text-gray-600">
                <li><strong className="text-slate-900">Service Providers:</strong> Third-party companies that help us operate our business, such as payment processors, marketing platforms, and IT service providers.</li>
                <li><strong className="text-slate-900">Insurance Companies:</strong> When assisting with your insurance claims, we may share relevant information with your insurance carrier.</li>
                <li><strong className="text-slate-900">Legal Requirements:</strong> When required by law, subpoena, or other legal process.</li>
                <li><strong className="text-slate-900">Business Transfers:</strong> In connection with a merger, acquisition, or sale of assets.</li>
              </ul>
              <p className="text-gray-600 leading-relaxed mt-3">We do not sell your personal information to third parties.</p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">Data Security</h2>
              <p className="text-gray-600 leading-relaxed">
                We implement reasonable security measures to protect your personal information from unauthorized access, alteration, disclosure, or destruction. However, no method of transmission over the internet or electronic storage is completely secure, and we cannot guarantee absolute security.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">Your Rights</h2>
              <p className="text-gray-600 leading-relaxed mb-3">Depending on your location, you may have the right to:</p>
              <ul className="list-disc pl-6 space-y-2 text-gray-600">
                <li>Access the personal information we hold about you</li>
                <li>Request correction of inaccurate information</li>
                <li>Request deletion of your personal information</li>
                <li>Opt out of marketing communications</li>
                <li>Request a copy of your data in a portable format</li>
              </ul>
              <p className="text-gray-600 leading-relaxed mt-3">
                To exercise any of these rights, please call <a href="tel:9542310508" className="text-teal-600 hover:text-teal-700">(954) 231-0508</a>.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">Third-Party Links</h2>
              <p className="text-gray-600 leading-relaxed">
                Our website may contain links to third-party websites. We are not responsible for the privacy practices or content of these external sites. We encourage you to review the privacy policies of any third-party sites you visit.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">Children&apos;s Privacy</h2>
              <p className="text-gray-600 leading-relaxed">
                Our services are not directed to individuals under the age of 18. We do not knowingly collect personal information from children. If we become aware that we have collected information from a child, we will take steps to delete it.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">Changes to This Policy</h2>
              <p className="text-gray-600 leading-relaxed">
                We may update this Privacy Policy from time to time. Changes will be posted on this page with an updated revision date. Your continued use of our website after any changes constitutes your acceptance of the updated policy.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">Contact Us</h2>
              <p className="text-gray-600 leading-relaxed">
                If you have questions about this Privacy Policy or our data practices, please contact us:
              </p>
              <ul className="list-none space-y-1 text-gray-600 mt-3">
                <li>Phone: <a href="tel:9542310508" className="text-teal-600 hover:text-teal-700">(954) 231-0508</a></li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
