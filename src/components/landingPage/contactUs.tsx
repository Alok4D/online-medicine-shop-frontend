"use client";

import { useSendContactMessageMutation } from '@/redux/api/contact/contactApi';
import { zodResolver } from '@hookform/resolvers/zod';
import { CheckCircle2, Clock, Mail, MapPin, Phone } from 'lucide-react';
import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import { z } from 'zod';
import { Dialog, DialogContent } from '@/components/ui/dialog';

const contactSchema = z.object({
  fullName: z.string().min(1, "Full name is required"),
  email: z.string().email("Invalid email address"),
  phone: z.string().optional(),
  subject: z.string().min(1, "Subject is required"),
  message: z.string().min(1, "Message is required"),
});

type ContactFormData = z.infer<typeof contactSchema>;

export default function ContactPage() {
  const [isSuccessModalOpen, setIsSuccessModalOpen] = useState(false);
  const [sendContactMessage, { isLoading }] = useSendContactMessageMutation();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactFormData) => {
    try {
      const payload = {
        name: data.fullName,
        email: data.email,
        phoneNumber: data.phone || "",
        subject: data.subject,
        message: data.message,
      };

      const response = await sendContactMessage(payload).unwrap();

      if (response.success) {
        setIsSuccessModalOpen(true);
        reset();
      } else {
        toast.error(response.message || "Failed to send message");
      }
    } catch (error) {
      toast.error("An error occurred. Please try again.");
      console.error(error);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Contact Header Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Contact Us</h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Have questions about our products or services? We&#36;re here to help. Reach out to our team.
          </p>
        </div>
      </section>

      {/* Contact Information Cards */}
      <div className="py-12 md:px-4 lg:px-0 px-2">
        <div className="max-w-[1357px] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {/* Phone */}
          <div className="bg-white rounded-lg p-6 shadow-sm border border-transparent hover:shadow-lg hover:-translate-y-1 hover:border-blue-100 transition-all duration-300 ease-in-out">
            <div className="flex items-start gap-4">
              <div className="bg-blue-50 p-3 rounded-lg flex-shrink-0 group-hover:bg-blue-100 transition-colors duration-300">
                <Phone className="w-6 h-6 text-blue-500 transition-transform duration-300 group-hover:scale-110" />
              </div>
              <div className="flex-1">
                <h3 className="text-gray-900 font-semibold text-lg mb-2">Phone</h3>
                <div className="space-y-1">
                  <p className="text-gray-600 text-sm">
                    Tel: <a href="tel:1-800-305-6069" className="text-blue-500 hover:underline hover:text-blue-600 transition-colors">1-800-305-6069</a>
                  </p>
                  <p className="text-gray-600 text-sm">
                    Tel: <a href="tel:1-678-385-6106" className="text-blue-500 hover:underline hover:text-blue-600 transition-colors">1-678-385-6106</a>
                  </p>
                  <p className="text-gray-600 text-sm">
                    Fax: <a href="tel:1-678-336-8945" className="text-blue-500 hover:underline hover:text-blue-600 transition-colors">1-678-336-8945</a>
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* e-Mail */}
          <div className="bg-white rounded-lg p-6 shadow-sm border border-transparent hover:shadow-lg hover:-translate-y-1 hover:border-blue-100 transition-all duration-300 ease-in-out">
            <div className="flex items-start gap-4">
              <div className="bg-blue-50 p-3 rounded-lg flex-shrink-0 group-hover:bg-blue-100 transition-colors duration-300">
                <Mail className="w-6 h-6 text-blue-500 transition-transform duration-300 group-hover:scale-110" />
              </div>
              <div className="flex-1">
                <h3 className="text-gray-900 font-semibold text-lg mb-2">e-Mail</h3>
                <div className="space-y-1">
                  <p className="text-sm">
                    <a href="mailto:info@eemedicals.com" className="text-blue-500 hover:underline hover:text-blue-600 transition-colors">info@eemedicals.com</a>
                  </p>
                  <p className="text-sm">
                    <a href="mailto:sales@eemedicals.com" className="text-blue-500 hover:underline hover:text-blue-600 transition-colors">sales@eemedicals.com</a>
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Office */}
          <div className="bg-white rounded-lg p-6 shadow-sm border border-transparent hover:shadow-lg hover:-translate-y-1 hover:border-blue-100 transition-all duration-300 ease-in-out">
            <div className="flex items-start gap-4">
              <div className="bg-blue-50 p-3 rounded-lg flex-shrink-0 group-hover:bg-blue-100 transition-colors duration-300">
                <MapPin className="w-6 h-6 text-blue-500 transition-transform duration-300 group-hover:scale-110" />
              </div>
              <div className="flex-1">
                <h3 className="text-gray-900 font-semibold text-lg mb-2">Office</h3>
                <p className="text-gray-600 text-sm">
                  400 Galleria Pkwy Suite 1500, Atlanta GA 30339
                </p>
              </div>
            </div>
          </div>

          {/* Business Hours */}
          <div className="bg-white rounded-lg py-6 px-4 shadow-sm border border-transparent hover:shadow-lg hover:-translate-y-1 hover:border-blue-100 transition-all duration-300 ease-in-out">
            <div className="flex items-start gap-4">
              <div className="bg-blue-50 p-3 rounded-lg flex-shrink-0 group-hover:bg-blue-100 transition-colors duration-300">
                <Clock className="w-6 h-6 text-blue-500 transition-transform duration-300 group-hover:scale-110" />
              </div>
              <div className="flex-1">
                <h3 className="text-gray-900 font-semibold text-lg mb-2">Business Hours</h3>
                <div className="space-y-1">
                  <p className="text-gray-600 text-sm">Monday - Friday: 9am - 6pm EST</p>
                  <p className="text-gray-600 text-sm">Sunday: Closed</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Contact Form Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-center text-gray-900 mb-10">Send us a Message</h2>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label htmlFor="fullName" className="block text-sm font-medium text-gray-700 mb-1">
                  Full Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  id="fullName"
                  {...register("fullName")}
                  className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${errors.fullName ? 'border-red-500' : 'border-gray-300'}`}
                />
                {errors.fullName && <p className="text-red-500 text-xs mt-1">{errors.fullName.message}</p>}
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                  Email Address <span className="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  id="email"
                  {...register("email")}
                  className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${errors.email ? 'border-red-500' : 'border-gray-300'}`}
                />
                {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
                  Phone Number
                </label>
                <input
                  type="tel"
                  id="phone"
                  {...register("phone")}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>

              <div>
                <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-1">
                  Subject <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  id="subject"
                  {...register("subject")}
                  className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${errors.subject ? 'border-red-500' : 'border-gray-300'}`}
                />
                {errors.subject && <p className="text-red-500 text-xs mt-1">{errors.subject.message}</p>}
              </div>
            </div>

            <div>
              <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">
                Message <span className="text-red-500">*</span>
              </label>
              <textarea
                id="message"
                rows={4}
                {...register("message")}
                className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${errors.message ? 'border-red-500' : 'border-gray-300'}`}
                placeholder="How can we help you?"
              ></textarea>
              {errors.message && <p className="text-red-500 text-xs mt-1">{errors.message.message}</p>}
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-4 rounded-lg transition-colors disabled:bg-blue-400 flex items-center justify-center gap-2"
            >
              {isLoading ? (
                <>
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  Sending...
                </>
              ) : "Send Message"}
            </button>
          </form>
        </div>
      </section>

      {/* Success Modal */}
      <Dialog open={isSuccessModalOpen} onOpenChange={setIsSuccessModalOpen}>
        <DialogContent className="sm:max-w-md p-0 overflow-hidden bg-white border-none rounded-2xl">
          <div className="flex flex-col items-center justify-center p-10 text-center">
            <div className="w-24 h-24 bg-green-50 rounded-full flex items-center justify-center mb-6">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center">
                <CheckCircle2 className="w-12 h-12 text-[#22C55E]" strokeWidth={3} />
              </div>
            </div>

            <h2 className="text-3xl font-bold text-gray-900 mb-4">Successfully</h2>

            <p className="text-gray-500 text-lg mb-8 max-w-[280px]">
              Your message has been sent successfully
            </p>

            <button
              onClick={() => setIsSuccessModalOpen(false)}
              className="w-full py-4 bg-[#006CF9] hover:bg-[#0058cc] text-white font-bold rounded-xl transition-all text-lg shadow-lg shadow-blue-200"
            >
              Continue
            </button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
