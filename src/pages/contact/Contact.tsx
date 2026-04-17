import React from 'react';
import Header from '../../components/layout/Header';
import Footer from '../../components/layout/Footer';
import ContactForm from '../../modules/contact/components/ContactForm';
import { Mail, Phone, MapPin } from 'lucide-react';

export default function Contact() {
  return (
    <div className="min-h-screen font-sans text-[#132A1A] bg-[#F8FAF8] flex flex-col">
      <Header />
      
      {/* Add a top padding so it clears the absolute header */}
      <main className="flex-grow pt-32 pb-24 px-6">
        <div className="max-w-7xl mx-auto">
          
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h1 className="text-4xl md:text-5xl font-bold text-[#020C04] mb-4">
              Get in <span className="text-[#49724B]">Touch</span>
            </h1>
            <p className="text-lg text-[#132A1A]/70">
              Have a question about PanunBazar? Our team is here to help you build your dream store.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-12 items-start bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-[#D5DFCF]/50">
            
            {/* Contact Information Sidebar */}
            <div className="lg:col-span-1 space-y-8">
              <div>
                <h3 className="text-xl font-bold text-[#020C04] mb-6">Contact Information</h3>
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-[#D5DFCF]/30 flex items-center justify-center flex-shrink-0 text-[#49724B]">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="font-semibold text-[#020C04]">Email Us</p>
                      <p className="text-[#132A1A]/70 text-sm mt-1">support@panunbazar.com</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-[#D5DFCF]/30 flex items-center justify-center flex-shrink-0 text-[#49724B]">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="font-semibold text-[#020C04]">Call Us</p>
                      <p className="text-[#132A1A]/70 text-sm mt-1">+91 98765 43210</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-[#D5DFCF]/30 flex items-center justify-center flex-shrink-0 text-[#49724B]">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="font-semibold text-[#020C04]">Visit Us</p>
                      <p className="text-[#132A1A]/70 text-sm mt-1">
                        123 Commerce Avenue<br />
                        Tech District, Srinagar<br />
                        Jammu & Kashmir 190001
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form Area */}
            <div className="lg:col-span-2">
              <ContactForm />
            </div>

          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}