import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, Clock, Globe, ArrowRight } from 'lucide-react';

// --- Form State Management ---
const useForm = (initialState) => {
  const [values, setValues] = useState(initialState);
  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues({
      ...values,
      [name]: value,
    });
  };
  return [values, handleChange];
};

// --- Framer Motion Variants ---
const containerVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { duration: 0.6, staggerChildren: 0.1 } 
  },
};

// --- Main Contact Page Component ---
const ContactPage = () => {
    const [formData, handleFormChange] = useForm({
        name: '',
        email: '',
        subject: '',
        message: '',
    });
    const [status, setStatus] = useState(null); // 'success', 'error', 'submitting'

    const handleSubmit = (e) => {
        e.preventDefault();
        setStatus('submitting');
        
        // Simulate API call delay
        setTimeout(() => {
            console.log('Form Submitted:', formData);
            
            // In a real application, you would send this data to a server.
            // On success:
            setStatus('success');
            // Reset form data if needed:
            // handleFormChange({ target: { name: 'name', value: '' } });
            // ... reset other fields
        }, 1500);
    };

    return (
      <div className="min-h-screen bg-gray-50">
        
        {/* 1. Contact Page Hero Banner */}
        <section className="pt-32 pb-20 bg-gradient-to-br from-indigo-50 to-purple-100 overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <p className="text-sm font-semibold uppercase tracking-wider text-purple-600 mb-2">Get in Touch</p>
              <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 mb-4">
                Let's <span className="text-indigo-600">Start the Conversation</span>
              </h1>
              <p className="text-xl text-gray-700 max-w-4xl mx-auto mb-8">
                Whether you have questions about a course, need technical support, or want to explore partnership opportunities, our team is here to help.
              </p>
              
              {/* Subtle visual element */}
              <div className="flex justify-center">
                <Globe className="w-8 h-8 text-indigo-400 animate-pulse" />
              </div>

            </motion.div>
          </div>
        </section>

        {/* 2. Main Contact Content: Form and Details */}
        <section className="py-20 md:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            <motion.div
                className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16"
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.1 }}
            >
                
                {/* Contact Form Column (2/3 width) */}
                <div className="lg:col-span-2">
                    <motion.div 
                        className="bg-white p-8 sm:p-12 rounded-2xl shadow-2xl border-t-4 border-purple-500 h-full"
                        variants={containerVariants}
                    >
                        <h2 className="text-3xl font-extrabold text-gray-900 mb-6">Send Us an Inquiry</h2>
                        
                        <form onSubmit={handleSubmit} className="space-y-6">
                            {/* Form Fields */}
                            <div>
                                <label htmlFor="name" className="block text-sm font-medium text-gray-700">Full Name</label>
                                <input
                                    type="text"
                                    name="name"
                                    id="name"
                                    value={formData.name}
                                    onChange={handleFormChange}
                                    required
                                    className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:ring-indigo-500 focus:border-indigo-500 transition"
                                />
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email Address</label>
                                    <input
                                        type="email"
                                        name="email"
                                        id="email"
                                        value={formData.email}
                                        onChange={handleFormChange}
                                        required
                                        className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:ring-indigo-500 focus:border-indigo-500 transition"
                                    />
                                </div>
                                <div>
                                    <label htmlFor="subject" className="block text-sm font-medium text-gray-700">Subject / Course of Interest</label>
                                    <input
                                        type="text"
                                        name="subject"
                                        id="subject"
                                        value={formData.subject}
                                        onChange={handleFormChange}
                                        className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:ring-indigo-500 focus:border-indigo-500 transition"
                                    />
                                </div>
                            </div>

                            <div>
                                <label htmlFor="message" className="block text-sm font-medium text-gray-700">Your Message</label>
                                <textarea
                                    name="message"
                                    id="message"
                                    rows="4"
                                    value={formData.message}
                                    onChange={handleFormChange}
                                    required
                                    className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:ring-indigo-500 focus:border-indigo-500 transition"
                                ></textarea>
                            </div>
                            
                            {/* Status Message */}
                            {status === 'success' && (
                                <p className="text-green-600 font-semibold flex items-center">
                                    <CheckCircle className="w-5 h-5 mr-2" />
                                    Thank you! Your message has been sent successfully. We'll be in touch soon.
                                </p>
                            )}
                            {status === 'error' && (
                                <p className="text-red-600 font-semibold">
                                    An error occurred. Please try again later or contact us via email.
                                </p>
                            )}
                            
                            {/* Submit Button */}
                            <motion.button
                                type="submit"
                                disabled={status === 'submitting'}
                                className={`w-full flex justify-center items-center py-3 px-6 border border-transparent rounded-full text-base font-medium text-white shadow-lg transition duration-300 transform ${
                                    status === 'submitting'
                                    ? 'bg-gray-400 cursor-not-allowed'
                                    : 'bg-indigo-600 hover:bg-indigo-700 hover:scale-[1.01]'
                                }`}
                                whileHover={{ scale: status !== 'submitting' ? 1.01 : 1 }}
                                whileTap={{ scale: status !== 'submitting' ? 0.99 : 1 }}
                            >
                                {status === 'submitting' ? (
                                    <>
                                        <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                                        Sending...
                                    </>
                                ) : (
                                    <>
                                        Send Message
                                        <Send className="w-5 h-5 ml-2" />
                                    </>
                                )}
                            </motion.button>

                        </form>
                    </motion.div>
                </div>
                
                {/* Contact Details Column (1/3 width) */}
                <div className="lg:col-span-1 space-y-8">
                    
                    {/* Office Details Card */}
                    <motion.div 
                        className="bg-white p-8 rounded-2xl shadow-xl h-full border border-gray-200"
                        variants={containerVariants}
                    >
                        <h3 className="text-2xl font-bold text-gray-900 mb-5 border-b pb-3">Office & Support</h3>
                        
                        <div className="space-y-6">
                            {/* Email */}
                            <div className="flex items-start">
                                <Mail className="w-6 h-6 text-indigo-600 mt-1 shrink-0" />
                                <div className="ml-4">
                                    <h4 className="text-lg font-semibold text-gray-800">Email Support</h4>
                                    <p className="text-gray-600">For admissions and general queries.</p>
                                    <a href="mailto:admissions@nexpro.in" className="text-indigo-600 hover:text-indigo-700 font-medium">admissions@nexpro.in</a>
                                </div>
                            </div>

                            {/* Phone */}
                            <div className="flex items-start">
                                <Phone className="w-6 h-6 text-indigo-600 mt-1 shrink-0" />
                                <div className="ml-4">
                                    <h4 className="text-lg font-semibold text-gray-800">Call Us</h4>
                                    <p className="text-gray-600">Mon-Fri, 9am - 5pm IST.</p>
                                    <a href="tel:+918001234567" className="text-indigo-600 hover:text-indigo-700 font-medium">+91 800-123-4567</a>
                                
                                </div>
                            </div>
                            
                            {/* Address */}
                            <div className="flex items-start">
                                <MapPin className="w-6 h-6 text-indigo-600 mt-1 shrink-0" />
                                <div className="ml-4">
                                    <h4 className="text-lg font-semibold text-gray-800">Headquarters</h4>
                                    <p className="text-gray-600">The Digital Hub, Plot #10,<br/> Cyber City, Gurugram, India</p>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                    
                    {/* Schedule a Call CTA */}
                    <motion.div
                        className="p-6 bg-indigo-600 rounded-2xl shadow-xl text-white text-center"
                        variants={containerVariants}
                    >
                        <h4 className="text-xl font-bold mb-2">Book a 1:1 Consultation</h4>
                        <p className="text-indigo-100 mb-4 text-sm">Talk directly to a career advisor.</p>
                        <a 
                            href="#"
                            className="inline-flex items-center justify-center px-4 py-2 border border-white text-sm font-medium rounded-full text-white bg-indigo-700 hover:bg-indigo-800 transition duration-300"
                        >
                            Schedule Now <ArrowRight className="w-4 h-4 ml-2" />
                        </a>
                    </motion.div>

                </div>

            </motion.div>
          </div>
        </section>

        {/* 3. Embedded Map Placeholder */}
        <section className="pb-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    className="h-96 w-full rounded-2xl shadow-xl overflow-hidden border-4 border-gray-200"
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true, amount: 0.1 }}
                    transition={{ duration: 0.6 }}
                >
                    {/* Placeholder for an embedded Google Map or similar */}
                    <div className="h-full w-full bg-gray-200 flex items-center justify-center">
                        <MapPin className="w-12 h-12 text-gray-500 mr-3" />
                        <p className="text-xl text-gray-500 font-semibold">Map View of Headquarters Location</p>
                    </div>
                </motion.div>
            </div>
        </section>

      </div>
    );
};

export default ContactPage;
