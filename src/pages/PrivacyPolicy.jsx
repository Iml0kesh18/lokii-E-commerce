import React from 'react'
import { Link } from 'react-router-dom'

const PrivacyPolicy = () => {
    return (
        <div className='min-h-[80vh] bg-zinc-50 py-20 px-6'>
            <div className='max-w-4xl mx-auto'>
                <div className='bg-white p-8 md:p-12 rounded-3xl border border-zinc-100 premium-shadow'>
                    <h1 className='text-4xl font-bold text-zinc-900 mb-8 tracking-tight'>Privacy Policy</h1>
                    <p className='text-zinc-500 text-sm mb-12'>Last updated: January 22, 2026</p>

                    <div className='space-y-8'>
                        <section>
                            <h2 className='text-2xl font-bold text-zinc-900 mb-4'>1. Information We Collect</h2>
                            <p className='text-zinc-600 leading-relaxed mb-4'>
                                We collect information that you provide directly to us, including:
                            </p>
                            <ul className='list-disc list-inside text-zinc-600 space-y-2 ml-4'>
                                <li>Name, email address, and contact information</li>
                                <li>Billing and shipping addresses</li>
                                <li>Payment information (processed securely through our payment providers)</li>
                                <li>Order history and preferences</li>
                                <li>Communications with our customer service team</li>
                            </ul>
                        </section>

                        <section>
                            <h2 className='text-2xl font-bold text-zinc-900 mb-4'>2. How We Use Your Information</h2>
                            <p className='text-zinc-600 leading-relaxed mb-4'>
                                We use the information we collect to:
                            </p>
                            <ul className='list-disc list-inside text-zinc-600 space-y-2 ml-4'>
                                <li>Process and fulfill your orders</li>
                                <li>Send you order confirmations and shipping updates</li>
                                <li>Respond to your questions and provide customer support</li>
                                <li>Send you promotional emails (you can opt-out anytime)</li>
                                <li>Improve our products and services</li>
                                <li>Prevent fraud and ensure security</li>
                            </ul>
                        </section>

                        <section>
                            <h2 className='text-2xl font-bold text-zinc-900 mb-4'>3. Information Sharing</h2>
                            <p className='text-zinc-600 leading-relaxed'>
                                We do not sell, trade, or rent your personal information to third parties. We may share your information with trusted service providers who assist us in operating our website, conducting our business, or servicing you, as long as those parties agree to keep this information confidential.
                            </p>
                        </section>

                        <section>
                            <h2 className='text-2xl font-bold text-zinc-900 mb-4'>4. Cookies and Tracking</h2>
                            <p className='text-zinc-600 leading-relaxed'>
                                We use cookies and similar tracking technologies to enhance your browsing experience, analyze site traffic, and understand where our visitors are coming from. You can control cookies through your browser settings.
                            </p>
                        </section>

                        <section>
                            <h2 className='text-2xl font-bold text-zinc-900 mb-4'>5. Data Security</h2>
                            <p className='text-zinc-600 leading-relaxed'>
                                We implement appropriate technical and organizational measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. However, no method of transmission over the Internet is 100% secure.
                            </p>
                        </section>

                        <section>
                            <h2 className='text-2xl font-bold text-zinc-900 mb-4'>6. Your Rights</h2>
                            <p className='text-zinc-600 leading-relaxed mb-4'>
                                You have the right to:
                            </p>
                            <ul className='list-disc list-inside text-zinc-600 space-y-2 ml-4'>
                                <li>Access the personal information we hold about you</li>
                                <li>Request correction of inaccurate information</li>
                                <li>Request deletion of your personal information</li>
                                <li>Opt-out of marketing communications</li>
                                <li>Object to processing of your personal information</li>
                            </ul>
                        </section>

                        <section>
                            <h2 className='text-2xl font-bold text-zinc-900 mb-4'>7. Children's Privacy</h2>
                            <p className='text-zinc-600 leading-relaxed'>
                                Our services are not directed to children under 13 years of age. We do not knowingly collect personal information from children under 13. If you become aware that a child has provided us with personal information, please contact us.
                            </p>
                        </section>

                        <section>
                            <h2 className='text-2xl font-bold text-zinc-900 mb-4'>8. Changes to This Policy</h2>
                            <p className='text-zinc-600 leading-relaxed'>
                                We may update this privacy policy from time to time. We will notify you of any changes by posting the new policy on this page and updating the "Last updated" date.
                            </p>
                        </section>

                        <section>
                            <h2 className='text-2xl font-bold text-zinc-900 mb-4'>9. Contact Us</h2>
                            <p className='text-zinc-600 leading-relaxed'>
                                If you have any questions about this Privacy Policy, please contact us at privacy@mkeshop.com or visit our <Link to="/contact" className='text-primary font-bold hover:underline cursor-pointer'>Contact page</Link>.
                            </p>
                        </section>
                    </div>

                    <div className='mt-12 pt-8 border-t border-zinc-200 text-center'>
                        <Link to="/" className='text-primary font-bold hover:underline cursor-pointer'>
                            Return to Home
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default PrivacyPolicy;
