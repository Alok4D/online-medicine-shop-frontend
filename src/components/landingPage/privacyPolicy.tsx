// app/privacy-policy/page.tsx  (or components/PrivacyPolicyPage.tsx)

import { Shield, Cookie, ClosedCaptionIcon, DownloadCloud, } from "lucide-react";

export default function PrivacyPolicyPage() {
  return (
    <>
      {/* Blue Header */}
      <div className="bg-[#2563eb] text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-white/20 rounded-full mb-6">
            <Shield className="w-8 h-8" />
          </div>
          <h1 className="text-3xl md:text-4xl font-bold mb-4">Privacy Policy</h1>
          <p className="text-blue-100 text-lg max-w-3xl mx-auto">
            We&#39;re committed to protecting your privacy and ensuring transparency
            about how we collect, use, and safeguard your personal information on our platform.
          </p>
          <p className="text-blue-200 text-sm mt-6">
            Last updated: February 01, 2026
          </p>
        </div>
      </div>

      {/* Main Content Card */}
      <div className="  mt-10 max-w-[1357px] mx-auto px-2 md:px-4">
        <div className="bg-white rounded-2xl  border border-gray-200 p-8 md:p-12 lg:p-16">
          {/* Section 1 */}
          <div className="flex gap-5 mb-10">
            <div className="flex-shrink-0 w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
              <ClosedCaptionIcon className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-3">
                Your personal information is secure
              </h2>
              <p className="text-gray-700 leading-relaxed">
                We employ the latest 128-bit encryption technology in all areas of the site which require you to provide your personal or account information.
                These include online ordering, insurance forms, and most contact forms. This is done to protect you from unauthorized use of the information you are sending to our server.
                To make sure you have the latest security features in your browser, download and install the latest version of Microsoft Internet Explorer, Firefox or Google Chrome.
              </p>
            </div>
          </div>

          {/* Section 2 */}
          <div className="flex gap-5 mb-10">
            <div className="flex-shrink-0 w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
              <Shield className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-3">
                We respect your privacy
              </h2>
              <p className="text-gray-700 leading-relaxed">
                Rest assured, MedSupply Pro will never sell your email address to 3rd party marketing organizations.
                This is true whether your email address is submitted through sweepstakes forms, free sample programs, customer surveys, online account creation,
                or placed an online or phone order. In addition, your email address will never be sold to 3rd party marketing organizations if it is collected through confidential medical or insurance records.
              </p>
            </div>
          </div>

          {/* Section 3 */}
          <div className="flex gap-5 mb-10">
            <div className="flex-shrink-0 w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
              <Cookie className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-3">
                We use, not abuse, cookies
              </h2>
              <p className="text-gray-700 leading-relaxed">
                E&E Medicals.com uses cookies to enhance your shopping and browsing experience.
                The text in an E&E Medicals.com cookie, by itself, only tells us that you have visited our site before.
                It does not store any personal information such as your e-mail address, street address or phone number.
              </p>
            </div>
          </div>

          {/* Section 4 - Detailed Policy */}
          <div className="flex gap-5">
            <div className="flex-shrink-0 w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
              <DownloadCloud className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-3">
                Privacy Notice Version 1.2 – August 3, 2010
              </h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                Keeping your personal information confidential is a top priority for all E&E Medicals.com employees.
                This Notice, which is required by state and federal law, explains our Privacy Policy.
              </p>
              <ul className="list-disc pl-6 space-y-3 text-gray-700 leading-relaxed">
                <li>
                  <strong>We will safeguard,</strong> according to strict standards of security, nonpublic, personal information our customers or representatives of our customers share with us.
                </li>
                <li>
                  &#39;Nonpublic, personal information,&#39; for example, would include such information as your name, address, telephone number, social security number, date of birth.
                  Website usage either online or on applications and other forms, and medical information. We will maintain safeguards, physical and electronic,
                  to protect that information. We will conduct our business in a manner that keeps personal customer information secure.
                </li>
                <li>
                  We will limit the collection and use of customer information to the minimum we require to deliver superior service and to administer our business.
                  We collect personal information about customers from your inquiries to E&E Medicals via phone, facsimile, Email, Mail courier, Website, or Web affiliates.
                </li>
                <li>
                  It is our policy that only authorized E&E Medicals.com employees who need to know your personal information will access and use it.
                  E&E Medicals may contact you regarding fund solicitation, sales, or product deliveries. E&E Medicals workers who violate our Privacy Policies are subject to the disciplinary process.
                </li>
                <li>
                  From time to time, we may provide your name, address and telephone number (not your e-mail address) to reputable companies whose products or services you may find of interest.
                  If you do not want us to disclose this information to these companies, please call 800-258-0889 or write to us at E&E Medicals and Contracting, 400 Galleria Pkwy Suite 1500, Atlanta, GA 30339.
                  Please be sure to include your first name, last name, address, city, state, zip code, and phone number to ensure we can process your request.
                  We will process your request promptly. Please be aware that you may receive another contact before your name removal takes effect.
                  We regret any inconvenience this may cause.
                </li>
                <li>
                  Whenever we retain other organizations to provide support services on behalf of E&E Medicals, we will require them to protect customers&#39; personal information.
                </li>
                <li>
                  All unsolicited suggestions, ideas, information or other submissions that are disclosed or communicated to E&E Medicals through the web site or via email shall become and remain the exclusive property of E&E Medicals.
                </li>
                <li>
                  To help us keep your customer information up-to-date and accurate, please contact E&E Medicals if there is any change in your personal information.
                </li>
                <li>
                  When necessary, we will review and revise our Privacy Policies to protect customer information.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Extra bottom padding */}
      <div className="h-20" />
    </>
  );
}