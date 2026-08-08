import React from 'react'
import { Link } from 'react-router-dom'

const TermsOfService = () => {
    return (
        <div className='min-h-[80vh] bg-slate-50 py-20 px-6'>
            <div className='max-w-4xl mx-auto'>
                <div className='bg-white p-8 md:p-12 rounded-3xl border border-slate-100 premium-shadow'>
                    <h1 className='text-4xl font-extrabold text-slate-900 mb-8 tracking-tight'>Terms of Service</h1>
                    <p className='text-slate-400 text-sm mb-12'>Last updated: August 7, 2026</p>

                    <div className='space-y-8'>
                        <section>
                            <h2 className='text-2xl font-bold text-slate-900 mb-4'>1. Acceptance of Terms</h2>
                            <p className='text-slate-600 leading-relaxed'>
                                By accessing and using Lokii Store, you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to these terms, please do not use our service.
                            </p>
                        </section>

                        <section>
                            <h2 className='text-2xl font-bold text-slate-900 mb-4'>2. Use License</h2>
                            <p className='text-slate-600 leading-relaxed mb-4'>
                                Permission is granted to temporarily download one copy of the materials on Lokii Store's website for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of title, and under this license you may not:
                            </p>
                            <ul className='list-disc list-inside text-slate-600 space-y-2 ml-4'>
                                <li>Modify or copy the materials</li>
                                <li>Use the materials for any commercial purpose or for any public display</li>
                                <li>Attempt to reverse engineer any software contained on Lokii Store's website</li>
                                <li>Remove any copyright or other proprietary notations from the materials</li>
                            </ul>
                        </section>

                        <section>
                            <h2 className='text-2xl font-bold text-slate-900 mb-4'>3. Product Information</h2>
                            <p className='text-slate-600 leading-relaxed'>
                                We strive to provide accurate product descriptions and pricing in INR (₹). However, we do not warrant that product descriptions, pricing, or other content is accurate, complete, reliable, current, or error-free. We reserve the right to correct any errors, inaccuracies, or omissions and to change or update information at any time without prior notice.
                            </p>
                        </section>

                        <section>
                            <h2 className='text-2xl font-bold text-slate-900 mb-4'>4. Pricing and Payment</h2>
                            <p className='text-slate-600 leading-relaxed'>
                                All prices are listed in INR (₹ Indian Rupees) and are subject to change without notice. We accept various secure payment methods across India. You agree to provide current, complete, and accurate purchase and account information for all purchases.
                            </p>
                        </section>

                        <section>
                            <h2 className='text-2xl font-bold text-slate-900 mb-4'>5. Shipping and Delivery</h2>
                            <p className='text-slate-600 leading-relaxed'>
                                We aim to process and ship orders across India within 1-3 business days. Delivery times vary based on location and shipping method selected. We are not responsible for delays caused by shipping carriers.
                            </p>
                        </section>

                        <section>
                            <h2 className='text-2xl font-bold text-slate-900 mb-4'>6. Returns and Refunds</h2>
                            <p className='text-slate-600 leading-relaxed'>
                                We accept returns within 30 days of purchase for most items. Products must be in original condition with all packaging and accessories. Refunds will be processed to the original payment method within 5-10 business days of receiving the returned item.
                            </p>
                        </section>

                        <section>
                            <h2 className='text-2xl font-bold text-slate-900 mb-4'>7. Limitation of Liability</h2>
                            <p className='text-slate-600 leading-relaxed'>
                                In no event shall Lokii Store or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on Lokii Store's website.
                            </p>
                        </section>

                        <section>
                            <h2 className='text-2xl font-bold text-slate-900 mb-4'>8. Contact Information</h2>
                            <p className='text-slate-600 leading-relaxed'>
                                If you have any questions about these Terms of Service, please contact us at support@lokiistore.in
                            </p>
                        </section>
                    </div>

                    <div className='mt-12 pt-8 border-t border-slate-200 text-center'>
                        <Link to="/" className='text-indigo-600 font-bold hover:underline cursor-pointer'>
                            Return to Home
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default TermsOfService;
