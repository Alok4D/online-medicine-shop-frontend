import React from 'react';

const TermsOfService = () => {
    return (
        <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-6xl mx-auto bg-white shadow-sm rounded-2xl overflow-hidden mt-12">
                <div className="bg-blue-600 py-10 px-8 text-center">
                    <h1 className="text-3xl font-bold text-white uppercase tracking-wider">Terms of Service</h1>
                    <p className="text-blue-100 mt-2">Last Updated: January 28, 2026</p>
                </div>

                <div className="p-8 sm:p-12 space-y-8 text-gray-700 leading-relaxed">
                    <section>
                        <h2 className="text-xl font-bold text-gray-900 border-b-2 border-blue-100 pb-2 mb-4">1. Acceptance of Terms</h2>
                        <p>
                            By accessing and using the E&E Medicals website and services, you agree to be bound by these Terms of Service. If you do not agree to all of these terms, please do not use our services. We provide medical supplies, equipment, and consulting services subject to the following conditions.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold text-gray-900 border-b-2 border-blue-100 pb-2 mb-4">2. Medical Equipment & Supplies</h2>
                        <p>
                            E&E Medicals specializes in professional-grade medical supplies, PPE, diagnostics, and AI medical devices.
                        </p>
                        <ul className="list-disc ml-6 mt-3 space-y-2">
                            <li>All products must be used according to the manufacturer&lsquo;s instructions.</li>
                            <li>Diagnostic results from AI devices should be verified by a qualified healthcare professional.</li>
                            <li>We reserve the right to limit the sales of our products to any person, geographic region, or jurisdiction.</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold text-gray-900 border-b-2 border-blue-100 pb-2 mb-4">3. User Accounts</h2>
                        <p>
                            To access certain features of our platform, you may be required to create an account. You are responsible for maintaining the confidentiality of your account credentials and for all activities that occur under your account.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold text-gray-900 border-b-2 border-blue-100 pb-2 mb-4">4. Pricing and Payments</h2>
                        <p>
                            Prices for our products are subject to change without notice. We use secure payment processors like Stripe to handle transactions. By providing payment information, you represent that you have the legal right to use any payment method provided.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold text-gray-900 border-b-2 border-blue-100 pb-2 mb-4">5. Professional Advice Disclaimer</h2>
                        <div className="bg-blue-50 p-4 rounded-lg border-l-4 border-blue-500 italic">
                            The information provided on this website is for informational purposes only and is not intended as a substitute for professional medical advice, diagnosis, or treatment. Always seek the advice of your physician or other qualified health provider with any questions you may have regarding a medical condition.
                        </div>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold text-gray-900 border-b-2 border-blue-100 pb-2 mb-4">6. Limitation of Liability</h2>
                        <p>
                            E&E Medicals and Consulting LLC shall not be liable for any indirect, incidental, special, consequential, or punitive damages resulting from your use of or inability to use our products or services.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold text-gray-900 border-b-2 border-blue-100 pb-2 mb-4">7. Governing Law</h2>
                        <p>
                            These terms shall be governed by and construed in accordance with the laws of the State of Georgia, United States, without regard to its conflict of law provisions.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold text-gray-900 border-b-2 border-blue-100 pb-2 mb-4">8. Contact Information</h2>
                        <p>
                            Questions about the Terms of Service should be sent to us at:
                            <br />
                            <strong>Email:</strong> info@eemedicals.com
                            <br />
                            <strong>Address:</strong> 400 Galleria Pkwy Suite 1500, Atlanta, GA 30339
                        </p>
                    </section>
                </div>
            </div>
        </div>
    );
};

export default TermsOfService;
