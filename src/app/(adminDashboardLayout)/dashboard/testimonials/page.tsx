"use client";

import React, { useState, useRef } from 'react';
import { Upload, Trash2, Play, ChevronLeft, ChevronRight, Star, Loader2, Loader } from 'lucide-react';
import { 
  useCreateTestimonialMutation, 
  useGetAllTestimonialsQuery, 
  useDeleteTestimonialMutation 
} from '@/redux/api/testimonial/testimonialApi';
import { toast } from 'sonner';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { ITestimonial } from '@/types/global';

const TestimonialsPage = () => {
  const [description, setDescription] = useState('');
  const [links, setLinks] = useState('');
  const [profileName, setProfileName] = useState('');
  const [location, setLocation] = useState('');
  const [profilePhoto, setProfilePhoto] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [testimonialToDelete, setTestimonialToDelete] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const { data: testimonialsData, isLoading: isLoadingTestimonials } = useGetAllTestimonialsQuery(undefined);
  const [createTestimonial, { isLoading: isCreating }] = useCreateTestimonialMutation();
  const [deleteTestimonial, { isLoading: isDeleting }] = useDeleteTestimonialMutation();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setProfilePhoto(file);
      const url = URL.createObjectURL(file);
      setPreviewUrl(url);
    }
  };

  const handleSubmit = async () => {
    if (!description || !profileName || !location || !profilePhoto) {
      toast.error('Please fill in all required fields and upload a photo');
      return;
    }

    try {
      const formData = new FormData();
      formData.append('profilePhoto', profilePhoto);
      
      const data = {
        profileName,
        location,
        description,
        links: links || ""
      };
      
      formData.append('data', JSON.stringify(data));

      await createTestimonial(formData).unwrap();
      
      toast.success('Testimonial created successfully');
      
      // Reset form
      setDescription('');
      setLinks('');
      setProfileName('');
      setLocation('');
      setProfilePhoto(null);
      setPreviewUrl(null);
      if (fileInputRef.current) fileInputRef.current.value = '';
    } catch (err) {
      console.error('Failed to create testimonial:', err);
      const error = err as { data?: { message?: string } };
      toast.error(error?.data?.message || 'Failed to create testimonial');
    }
  };

  const confirmDelete = (id: string) => {
    setTestimonialToDelete(id);
    setDeleteModalOpen(true);
  };

  const handleDelete = async () => {
    if (!testimonialToDelete) return;
    
    try {
      await deleteTestimonial(testimonialToDelete).unwrap();
      toast.success('Testimonial deleted successfully');
      setDeleteModalOpen(false);
      setTestimonialToDelete(null);
    } catch (err) {
      const error = err as { data?: { message?: string } };
      toast.error(error?.data?.message || 'Failed to delete testimonial');
    }
  };

  const testimonials = testimonialsData?.data || [];

  return (
    <div className="max-w-7xl mx-auto p-8 bg-gray-50 min-h-screen font-sans">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-800">Manage Testimonials</h1>
        <p className="text-gray-500">Add and manage customer testimonials for your website.</p>
      </div>
      
      {/* Input Section */}
      <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 mb-12">
        <div className="space-y-6">
          {/* Description */}
          <div>
            <label className="flex items-center gap-2 text-gray-800 font-bold mb-3">
              <span className="w-1 h-5 bg-blue-600 rounded-full"></span> Description
            </label>
            <textarea 
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Comment......" 
              className="w-full p-4 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none h-32"
            />
          </div>

          {/* Link */}
          <div>
            <label className="flex items-center gap-2 text-gray-800 font-bold mb-3">
              <span className="w-1 h-5 bg-blue-600 rounded-full"></span> Link
            </label>
            <input 
              type="text" 
              value={links}
              onChange={(e) => setLinks(e.target.value)}
              placeholder="Link" 
              className="w-full p-4 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>

          {/* Bottom Inputs Row */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label className="flex items-center gap-2 text-gray-800 font-bold mb-3">
                <span className="w-1 h-5 bg-blue-600 rounded-full"></span> Profile Photo
              </label>
              <input 
                type="file" 
                ref={fileInputRef}
                onChange={handleFileChange}
                accept="image/*"
                className="hidden"
              />
              <div 
                onClick={() => fileInputRef.current?.click()}
                className="border-2 border-dashed border-blue-100 bg-blue-50/50 rounded-xl p-4 flex flex-col justify-center items-center cursor-pointer hover:bg-blue-50 transition min-h-[100px]"
              >
                {previewUrl ? (
                  <img src={previewUrl} alt="Preview" className="w-16 h-16 rounded-full object-cover" />
                ) : (
                  <div className="bg-blue-100 p-2 rounded-lg">
                    <Upload className="text-blue-600 w-6 h-6" />
                  </div>
                )}
                <span className="text-xs text-blue-600 mt-2">{profilePhoto ? profilePhoto.name : 'Upload Photo'}</span>
              </div>
            </div>

            <div>
              <label className="flex items-center gap-2 text-gray-800 font-bold mb-3">
                <span className="w-1 h-5 bg-blue-600 rounded-full"></span> Profile Name
              </label>
              <input 
                type="text" 
                value={profileName}
                onChange={(e) => setProfileName(e.target.value)}
                placeholder="Name" 
                className="w-full p-4 border border-gray-200 rounded-xl outline-none"
              />
            </div>

            <div>
              <label className="flex items-center gap-2 text-gray-800 font-bold mb-3">
                <span className="w-1 h-5 bg-blue-600 rounded-full"></span> Location
              </label>
              <input 
                type="text" 
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="Location" 
                className="w-full p-4 border border-gray-200 rounded-xl outline-none"
              />
            </div>
          </div>

          <div className="flex justify-end">
            <button 
              onClick={handleSubmit}
              disabled={isCreating}
              className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-10 rounded-xl transition shadow-lg shadow-blue-200 flex items-center gap-2 disabled:bg-blue-400"
            >
              {isCreating && <Loader2 className="animate-spin h-5 w-5" />}
              Save Testimonial
            </button>
          </div>
        </div>
      </div>

      {/* Slider Controls */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold text-gray-800">Existing Testimonials</h2>
        <div className="flex gap-2">
          <button className="p-2 border border-gray-200 rounded-full hover:bg-white transition text-gray-400">
            <ChevronLeft size={24} />
          </button>
          <button className="p-2 border border-blue-200 rounded-full hover:bg-white transition text-blue-500">
            <ChevronRight size={24} />
          </button>
        </div>
      </div>

      {/* Testimonials Grid */}
      {isLoadingTestimonials ? (
        <div className="flex justify-center py-12">
          <Loader className="animate-spin h-10 w-10 text-blue-600" />
        </div>
      ) : testimonials.length === 0 ? (
        <div className="bg-white p-12 rounded-2xl text-center border border-gray-100">
          <p className="text-gray-500">No testimonials found. Add your first one above!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((testimonial: ITestimonial) => (
            <TestimonialCard 
              key={testimonial.id} 
              testimonial={testimonial} 
              onDelete={() => confirmDelete(testimonial.id)} 
            />
          ))}
        </div>
      )}

      {/* Delete Confirmation Modal */}
      <Dialog open={deleteModalOpen} onOpenChange={setDeleteModalOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold text-gray-900">Confirm Deletion</DialogTitle>
            <DialogDescription className="text-gray-500 pt-2">
              Are you sure you want to delete this testimonial? This action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="mt-6 gap-3 sm:gap-0">
            <button
              onClick={() => setDeleteModalOpen(false)}
              className="px-6 py-2.5 rounded-xl border border-gray-200 text-gray-600 font-semibold hover:bg-gray-50 transition"
            >
              Cancel
            </button>
            <button
              onClick={handleDelete}
              disabled={isDeleting}
              className="px-6 py-2.5 rounded-xl bg-red-600 text-white font-semibold hover:bg-red-700 transition flex items-center justify-center gap-2 disabled:bg-red-400 min-w-[120px]"
            >
              {isDeleting && <Loader2 className="h-4 w-4 animate-spin" />}
              Delete Now
            </button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

// Sub-component for individual card
const TestimonialCard = ({ testimonial, onDelete }: { testimonial: ITestimonial, onDelete: () => void }) => {
  const getYouTubeId = (url: string) => {
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
    const match = url?.match(regExp);
    return (match && match[2].length === 11) ? match[2] : null;
  };

  const videoId = getYouTubeId(testimonial.links);
  const thumbnailUrl = videoId ? `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg` : null;

  return (
    <div className="bg-white rounded-lg overflow-hidden shadow-sm border border-gray-100 flex flex-col h-full group hover:shadow-md transition-shadow relative">
      {/* Delete Button - Absolute Top Right */}
      <button 
        onClick={(e) => {
          e.preventDefault();
          onDelete();
        }}
        className="absolute top-2 right-2 z-20 text-red-500 hover:text-red-700 bg-white/80 p-1.5 rounded-full shadow-sm hover:bg-white transition-colors"
        title="Delete Testimonial"
      >
        <Trash2 size={18} />
      </button>

      {/* Header Image Section */}
      <div className="relative h-44 bg-gray-100 overflow-hidden">
        {/* Background Image (YouTube Thumb or Branded Background) */}
        <img 
          src={thumbnailUrl || "/testimonial_card_bg.png"} 
          alt="Background" 
          className="absolute inset-0 w-full h-full object-cover"
        />
        
        {/* Dark overlay for video thumbnails to improve text readability */}
        {thumbnailUrl && <div className="absolute inset-0 bg-black/30 group-hover:bg-black/20 transition-colors" />}

   


        {/* Play Button Overlay */}
        {testimonial.links && (
          <a 
            href={testimonial.links} 
            target="_blank" 
            rel="noopener noreferrer"
            className="absolute left-[45%] top-1/2 -translate-y-1/2 z-10 group/play"
          >
            <div className="w-10 h-10 border-2 border-white rounded-full flex items-center justify-center bg-black/10 group-hover/play:scale-110 transition-transform">
              <Play className="fill-white text-white ml-0.5" size={16} />
            </div>
          </a>
        )}

 
      </div>

      {/* Content Section */}
      <div className="p-6 flex flex-col flex-grow items-center text-center">
        <h4 className="text-lg font-bold text-gray-800 mb-1">{testimonial.profileName}</h4>
        
        <div className="flex gap-0.5 mb-4">
          {[...Array(5)].map((_, i) => (
            <Star key={i} size={16} className="fill-[#fdb241] text-[#fdb241]" />
          ))}
        </div>
        
        <p className="text-gray-600 text-sm leading-relaxed mb-4 flex-grow italic line-clamp-4">
          &quot;{testimonial.description}&quot;
        </p>
      </div>
    </div>
  );
};

export default TestimonialsPage;