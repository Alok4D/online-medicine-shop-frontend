"use client";

import { useState, useEffect } from "react";
import { toast } from "sonner";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

// Home banners API hooks
import {
  useCreateBannerMutation,
  useDeleteBannerMutation,
  useGetAllBannersQuery,
  useToggleBannerMutation,
} from "@/redux/api/content/contentApi";

// Product banners API hooks
import {
  useCreateProductBannerMutation,
  useDeleteProductBannerMutation,
  useGetAllProductBannersQuery,
  useToggleProductBannerMutation,
} from "@/redux/api/contentProduct/contentProductApi";

// FAQ API hooks
import {
  useCreateFAQMutation,
  useDeleteFAQMutation,
  useGetAllFAQsQuery,
  useToggleFAQMutation,
  useUpdateFAQMutation,
} from "@/redux/api/contentFaq/contentFaqApi";

import type { FAQ } from "@/redux/api/contentFaq/contentFaqApi";
import { getErrorMessage } from "@/hooks/getErrorMessage";
import {
  useGetHomeContentQuery,
  useCreateHomeContentMutation,
  useUpdateHomeContentMutation,
  useDeleteHomeContentMutation,
  useGetHomeBrandsQuery,
  useCreateHomeBrandMutation,
  useDeleteHomeBrandMutation,
} from "@/redux/api/homeContent/homeContentApi";
import { useGenerateAIDescriptionMutation } from "@/redux/api/product/productApi";

export default function ContentPage() {
  const [isHomeModalOpen, setIsHomeModalOpen] = useState(false);
  const [isProductModalOpen, setIsProductModalOpen] = useState(false);
  const [isFAQModalOpen, setIsFAQModalOpen] = useState(false);
  const [error, setError] = useState("");
  const [homeHeading, setHomeHeading] = useState(
    "Premium Medical Supplies for Healthcare Professionals",
  );
  const [homeDescription, setHomeDescription] = useState(
    "Quality equipment, competitive prices, and fast delivery. Everything you need in one place.",
  );

  const [bannerImage, setBannerImage] = useState<File | null>(null);
  const [bannerImagePreview, setBannerImagePreview] = useState<string>("");
  const [dragActive, setDragActive] = useState(false);

  // FAQ States
  const [faqQuestion, setFaqQuestion] = useState("");
  const [faqAnswer, setFaqAnswer] = useState("");
  const [editingFAQId, setEditingFAQId] = useState<string | null>(null);
  const [expandedFAQs, setExpandedFAQs] = useState<Set<string>>(new Set());

  // Delete Confirmation States
  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false);
  const [deleteData, setDeleteData] = useState<{ type: string; id: string; name?: string } | null>(null);

  // ── Home Banners ─ Real API ────────────────────────────────
  const { data: homeResponse, isLoading: isHomeLoading } =
    useGetAllBannersQuery();
  const [createHomeBanner, { isLoading: isCreatingHome }] =
    useCreateBannerMutation();
  const [toggleHomeBanner] = useToggleBannerMutation();
  const [deleteHomeBanner] = useDeleteBannerMutation();

  const homeBanners = homeResponse?.data ?? [];

  // ── Product Banners ─ Real API ─────────────────────────────
  const { data: productResponse, isLoading: isProductLoading } =
    useGetAllProductBannersQuery();
  const [createProductBanner, { isLoading: isCreatingProduct }] =
    useCreateProductBannerMutation();
  const [toggleProductBanner] = useToggleProductBannerMutation();
  const [deleteProductBanner] = useDeleteProductBannerMutation();

  const productBanners = productResponse?.data ?? [];

  // ── FAQs ─ Real API ────────────────────────────────────────
  const { data: faqResponse, isLoading: isFAQLoading } = useGetAllFAQsQuery();
  const [createFAQ, { isLoading: isCreatingFAQ }] = useCreateFAQMutation();
  const [updateFAQ, { isLoading: isUpdatingFAQ }] = useUpdateFAQMutation();
  const [toggleFAQ] = useToggleFAQMutation();
  const [deleteFAQ] = useDeleteFAQMutation();

  const faqs = faqResponse?.data ?? [];

  // ── Landing Page Content & Brands ─ Real API ────────────────
  const { data: homeContentRes, isLoading: isContentLoading } =
    useGetHomeContentQuery();
  const [createHomeContent, { isLoading: isCreatingContentMutation }] =
    useCreateHomeContentMutation();
  const [updateHomeContent, { isLoading: isUpdatingContentMutation }] =
    useUpdateHomeContentMutation();
  const [deleteHomeContent] = useDeleteHomeContentMutation();

  const { data: homeBrandsRes, isLoading: isBrandsLoading } = useGetHomeBrandsQuery();
  const [createHomeBrand, { isLoading: isCreatingBrand }] =
    useCreateHomeBrandMutation();
  const [deleteHomeBrand] = useDeleteHomeBrandMutation();
  const [generateAIDescription, { isLoading: isGeneratingAI }] = useGenerateAIDescriptionMutation();

  const homeContentData = homeContentRes?.data?.[0];
  const brands = homeBrandsRes?.data ?? [];

  const [contentText, setContentText] = useState("");
  const [aiContentText, setAiContentText] = useState("");
  const [brandImage, setBrandImage] = useState<File | null>(null);
  const [brandPreview, setBrandPreview] = useState("");
  const [brandDragActive, setBrandDragActive] = useState(false);

  // Helper to handle rich text actions in textarea
  const handleRichTextAction = (
    action: string,
    stateSetter: React.Dispatch<React.SetStateAction<string>>,
    textareaId: string
  ) => {
    const textarea = document.getElementById(textareaId) as HTMLTextAreaElement;
    if (!textarea) return;

    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const text = textarea.value;
    const selection = text.substring(start, end);

    let replacement = "";
    switch (action) {
      case "bold":
        replacement = `**${selection}**`;
        break;
      case "italic":
        replacement = `*${selection}*`;
        break;
      case "underline":
        replacement = `<u>${selection}</u>`;
        break;
      case "list":
        replacement = selection
          ? selection
            .split("\n")
            .map((line) => `• ${line}`)
            .join("\n")
          : "• ";
        break;
      default:
        return;
    }

    const newValue = text.substring(0, start) + replacement + text.substring(end);
    stateSetter(newValue);

    // Focus back and set cursor
    setTimeout(() => {
      textarea.focus();
      const newCursorPos = start + replacement.length;
      textarea.setSelectionRange(newCursorPos, newCursorPos);
    }, 0);
  };

  useEffect(() => {
    if (homeContentData) {
      setContentText(homeContentData.content);
    }
  }, [homeContentData]);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setBannerImage(file);
      const reader = new FileReader();
      reader.onloadend = () => setBannerImagePreview(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    const file = e.dataTransfer.files?.[0];
    if (file && file.type.startsWith("image/")) {
      setBannerImage(file);
      const reader = new FileReader();
      reader.onloadend = () => setBannerImagePreview(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  // Home banner add — Real API
  const handleAddHomeBanner = async () => {
    if (!bannerImage) {
      toast.error("Please select an image");
      return;
    }

    const formData = new FormData();
    formData.append("file", bannerImage);

    try {
      await createHomeBanner(formData).unwrap();
      toast.success("Home banner added successfully");
      resetModal();
      setIsHomeModalOpen(false);
    } catch (err: unknown) {
      const msg = getErrorMessage(err);
      setError(msg);
      toast.error(msg);
    }
  };

  // Product banner add — Real API
  const handleAddProductBanner = async () => {
    if (!bannerImage) {
      toast.error("Please select an image");
      return;
    }

    const formData = new FormData();
    formData.append("file", bannerImage);

    try {
      await createProductBanner(formData).unwrap();
      toast.success("Product banner added successfully");
      resetModal();
      setIsProductModalOpen(false);
    } catch (err: unknown) {
      const msg = getErrorMessage(err);
      setError(msg);
      toast.error(msg);
    }
  };

  const resetModal = () => {
    setBannerImage(null);
    setBannerImagePreview("");
    setDragActive(false);
  };

  const toggleBannerStatus = async (
    type: "home" | "product",
    id: string,
    currentIsActive: boolean,
  ) => {
    try {
      if (type === "home") {
        await toggleHomeBanner(id).unwrap();
      } else {
        await toggleProductBanner({ id, isActive: !currentIsActive }).unwrap();
      }
      toast.success("Banner visibility updated");
    } catch (err: unknown) {
      const msg = getErrorMessage(err);
      setError(msg);
      toast.error(msg);
    }
  };

  const requestDelete = (type: string, id: string, name?: string) => {
    setDeleteData({ type, id, name });
    setDeleteConfirmOpen(true);
  };

  const confirmDeletion = async () => {
    if (!deleteData) return;
    const { type, id } = deleteData;

    try {
      if (type === "home-banner") {
        await deleteHomeBanner(id).unwrap();
      } else if (type === "product-banner") {
        await deleteProductBanner(id).unwrap();
      } else if (type === "faq") {
        await deleteFAQ(id).unwrap();
      } else if (type === "home-content") {
        await deleteHomeContent(id).unwrap();
        setContentText("");
      } else if (type === "brand") {
        await deleteHomeBrand(id).unwrap();
      }
      toast.success("Deleted successfully");
    } catch (err: unknown) {
      const msg = getErrorMessage(err);
      toast.error(msg);
    } finally {
      setDeleteConfirmOpen(false);
      setDeleteData(null);
    }
  };

  // FAQ Functions
  const openFAQModal = () => {
    setFaqQuestion("");
    setFaqAnswer("");
    setEditingFAQId(null);
    setIsFAQModalOpen(true);
  };

  const openEditFAQModal = (faq: FAQ) => {
    setFaqQuestion(faq.question);
    setFaqAnswer(faq.answer);
    setEditingFAQId(faq.id);
    setIsFAQModalOpen(true);
  };

  const handleAddOrUpdateFAQ = async () => {
    if (!faqQuestion.trim() || !faqAnswer.trim()) {
      toast.error("Please enter both question and answer");
      return;
    }

    try {
      if (editingFAQId) {
        await updateFAQ({
          id: editingFAQId,
          data: { question: faqQuestion.trim(), answer: faqAnswer.trim() },
        }).unwrap();
        toast.success("FAQ updated successfully");
      } else {
        await createFAQ({
          question: faqQuestion.trim(),
          answer: faqAnswer.trim(),
        }).unwrap();
        toast.success("FAQ added successfully");
      }
      setIsFAQModalOpen(false);
      setFaqQuestion("");
      setFaqAnswer("");
      setEditingFAQId(null);
    } catch (err: unknown) {
      const msg = getErrorMessage(err);
      setError(msg);
      toast.error(msg);
    }
  };

  const toggleFAQStatus = async (id: string, currentIsActive: boolean) => {
    try {
      await toggleFAQ({ id, isActive: !currentIsActive }).unwrap();
      toast.success("FAQ visibility updated");
    } catch (err: unknown) {
      const msg = getErrorMessage(err);
      setError(msg);
      toast.error(msg);
    }
  };

  const toggleFAQExpansion = (id: string) => {
    setExpandedFAQs((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(id)) {
        newSet.delete(id);
      } else {
        newSet.add(id);
      }
      return newSet;
    });
  };

  const openHomeModal = () => {
    resetModal();
    setIsHomeModalOpen(true);
  };

  const openProductModal = () => {
    resetModal();
    setIsProductModalOpen(true);
  };

  // ── Home Content & Brand Functions ─────────────────────────
  const handleContentSubmit = async () => {
    if (!contentText.trim()) {
      toast.error("Please enter content");
      return;
    }

    try {
      if (homeContentData) {
        await updateHomeContent({
          id: homeContentData.id,
          data: { content: contentText.trim() },
        }).unwrap();
        toast.success("Content updated successfully");
      } else {
        await createHomeContent({ content: contentText.trim() }).unwrap();
        toast.success("Content created successfully");
      }
    } catch (err: unknown) {
      const msg = getErrorMessage(err);
      toast.error(msg);
    }
  };

  const handleBrandImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setBrandImage(file);
      const reader = new FileReader();
      reader.onloadend = () => setBrandPreview(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const handleBrandDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setBrandDragActive(true);
    } else if (e.type === "dragleave") {
      setBrandDragActive(false);
    }
  };

  const handleBrandDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setBrandDragActive(false);

    const file = e.dataTransfer.files?.[0];
    if (file && file.type.startsWith("image/")) {
      setBrandImage(file);
      const reader = new FileReader();
      reader.onloadend = () => setBrandPreview(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const handleAddBrand = async () => {
    if (!brandImage) {
      toast.error("Please select a brand image");
      return;
    }

    const formData = new FormData();
    formData.append("image", brandImage);

    try {
      await createHomeBrand(formData).unwrap();
      toast.success("Brand added successfully");
      setBrandImage(null);
      setBrandPreview("");
    } catch (err: unknown) {
      const msg = getErrorMessage(err);
      toast.error(msg);
    }
  };

  // Loading state
  if (isHomeLoading || isProductLoading || isFAQLoading || isContentLoading || isBrandsLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        <p className="mt-4 text-gray-600">Loading content...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-[1357px] mx-auto space-y-12">
        {/* Home Page Section */}
        <div>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-semibold">Home Page Add Banner</h2>
            <button
              onClick={openHomeModal}
              className="bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center gap-2"
              disabled={isCreatingHome}
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M12 4v16m8-8H4"
                />
              </svg>
              Add Banner
            </button>
          </div>

          <div className="space-y-6">
            {homeBanners.map((banner) => (
              <div
                key={banner.id}
                className="bg-white rounded-lg border border-gray-200 p-4"
              >
                <div className="relative">
                  <img
                    src={banner.image}
                    alt={banner.tag}
                    className="w-[500px] h-[280px] rounded-lg object-cover"
                  />
                  <div className="absolute bottom-3 left-3 flex items-center gap-2">
                    <div className="flex items-center space-x-2 bg-white/90 p-1.5 rounded-full backdrop-blur-sm shadow-sm">
                      <Switch
                        id={`home-banner-${banner.id}`}
                        checked={banner.isActive}
                        onCheckedChange={() =>
                          toggleBannerStatus("home", banner.id, banner.isActive)
                        }
                      />
                      <Label
                        htmlFor={`home-banner-${banner.id}`}
                        className="text-xs font-medium text-gray-700 cursor-pointer pr-1 select-none"
                      >
                        {banner.isActive ? "Active" : "Inactive"}
                      </Label>
                    </div>
                    <button
                      onClick={() => requestDelete("home-banner", banner.id, "Home Banner")}
                      className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-red-500 hover:bg-red-50"
                    >
                      <svg
                        className="w-5 h-5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                        />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Product Page Section */}
        <div>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-semibold">Product Page Add Banner</h2>
            <button
              onClick={openProductModal}
              className="bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center gap-2"
              disabled={isCreatingProduct}
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M12 4v16m8-8H4"
                />
              </svg>
              Add Banner
            </button>
          </div>

          <div className="space-y-6">
            {productBanners.map((banner) => (
              <div
                key={banner.id}
                className="bg-white rounded-lg border border-gray-200 p-4"
              >
                <div className="relative">
                  <img
                    src={banner.image}
                    alt={banner.tag}
                    className="w-[500px] h-[280px] rounded-lg object-cover"
                  />
                  <div className="absolute bottom-3 left-3 flex items-center gap-2">
                    <div className="flex items-center space-x-2 bg-white/90 p-1.5 rounded-full backdrop-blur-sm shadow-sm">
                      <Switch
                        id={`product-banner-${banner.id}`}
                        checked={banner.isActive}
                        onCheckedChange={() =>
                          toggleBannerStatus(
                            "product",
                            banner.id,
                            banner.isActive,
                          )
                        }
                      />
                      <Label
                        htmlFor={`product-banner-${banner.id}`}
                        className="text-xs font-medium text-gray-700 cursor-pointer pr-1"
                      >
                        {banner.isActive ? "Active" : "Inactive"}
                      </Label>
                    </div>
                    <button
                      onClick={() => requestDelete("product-banner", banner.id, "Product Banner")}
                      className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-red-500 hover:bg-red-50"
                    >
                      <svg
                        className="w-5 h-5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                        />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Landing Page Content Section */}
        <div className="bg-white rounded-xl border border-gray-200 p-8 shadow-sm">
          <div className="mb-6">
            <h2 className="text-2xl font-semibold text-gray-900">Landing Page Content</h2>
            <p className="text-gray-500 text-sm mt-1">Add or update the main content for your landing page.</p>
          </div>

          <div className="space-y-4">
            {/* Rich Text Editor Toolbar */}
            <div className="flex items-center gap-1 p-2 border border-gray-200 rounded-xl bg-gray-50/30 w-fit">
              <button
                onClick={() => handleRichTextAction("bold", setContentText, "landing-textarea")}
                className="p-2 hover:bg-gray-100 rounded-lg text-gray-600 font-bold px-3 transition-colors"
                title="Bold"
              >
                B
              </button>
              <button
                onClick={() => handleRichTextAction("underline", setContentText, "landing-textarea")}
                className="p-2 hover:bg-gray-100 rounded-lg text-gray-600 underline px-3 transition-colors"
                title="Underline"
              >
                U
              </button>
              <div className="h-4 w-px bg-gray-300 mx-1"></div>
              <button className="p-2 hover:bg-gray-100 rounded-lg text-gray-600 flex items-center gap-1 px-2 transition-colors">
                12 <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
              </button>
              <div className="h-4 w-px bg-gray-300 mx-1"></div>
              <button
                onClick={() => handleRichTextAction("italic", setContentText, "landing-textarea")}
                className="p-2 hover:bg-gray-100 rounded-lg text-gray-600 italic px-3 transition-colors"
                title="Italic"
              >
                I
              </button>
              <div className="h-4 w-px bg-gray-300 mx-1"></div>
              <button className="p-2 hover:bg-gray-100 rounded-lg text-gray-600 transition-colors">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h10M4 18h16" /></svg>
              </button>
              <button className="p-2 hover:bg-gray-100 rounded-lg text-gray-600 transition-colors">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M7 12h10M4 18h16" /></svg>
              </button>
              <button className="p-2 hover:bg-gray-100 rounded-lg text-gray-600 transition-colors">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M10 12h10M4 18h16" /></svg>
              </button>
              <div className="h-4 w-px bg-gray-300 mx-1"></div>
              <button
                onClick={() => handleRichTextAction("list", setContentText, "landing-textarea")}
                className="p-2 hover:bg-gray-100 rounded-lg text-gray-600 transition-colors"
                title="Bullet List"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" /></svg>
              </button>
            </div>

            <textarea
              id="landing-textarea"
              value={contentText}
              onChange={(e) => setContentText(e.target.value)}
              className="w-full h-48 px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all resize-none text-gray-700 bg-gray-50/50"
              placeholder="Type something..."
            />

            <div className="flex items-center gap-3">
              <button
                onClick={handleContentSubmit}
                disabled={isCreatingContentMutation || isUpdatingContentMutation}
                className="bg-blue-600 text-white px-6 py-2.5 rounded-lg font-medium hover:bg-blue-700 transition-all flex items-center gap-2 disabled:opacity-50"
              >
                {isCreatingContentMutation || isUpdatingContentMutation ? (
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : null}
                {homeContentData ? "Update Content" : "Add Content"}
              </button>

              {homeContentData && (
                <button
                  onClick={() => requestDelete("home-content", homeContentData.id, "Home Content")}
                  className="px-6 py-2.5 rounded-lg font-medium text-red-600 hover:bg-red-50 transition-all"
                >
                  Delete
                </button>
              )}
            </div>
          </div>
        </div>



        {/* Add Brands Section */}
        <div className="bg-white rounded-xl border border-gray-200 p-8 shadow-sm">
          <div className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900">Add Brands</h2>
            <p className="text-gray-500 text-sm mt-1">Upload brand logos to display on the landing page.</p>
          </div>

          <div className="space-y-8">
            <div
              onDragEnter={handleBrandDrag}
              onDragLeave={handleBrandDrag}
              onDragOver={handleBrandDrag}
              onDrop={handleBrandDrop}
              className={`border-2 border-dashed rounded-xl p-10 text-center cursor-pointer transition-all ${brandDragActive
                ? "border-blue-500 bg-blue-50 shadow-inner"
                : "border-gray-200 hover:border-gray-300 bg-gray-50/30"
                }`}
            >
              <input
                type="file"
                accept="image/*"
                onChange={handleBrandImageChange}
                className="hidden"
                id="brand-upload"
              />
              <label htmlFor="brand-upload" className="cursor-pointer">
                {brandPreview ? (
                  <div className="relative inline-block group">
                    <img
                      src={brandPreview}
                      alt="Brand Preview"
                      className="max-h-32 mx-auto rounded-lg shadow-md"
                    />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center rounded-lg">
                      <p className="text-white text-xs font-medium">Change Image</p>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-3">
                    <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-gray-700 font-medium">Click to browse or</p>
                      <p className="text-gray-500">drag and drop your files</p>
                    </div>
                    <p className="text-gray-400 text-sm">450×450</p>
                  </div>
                )}
              </label>
            </div>

            {brandImage && (
              <button
                onClick={handleAddBrand}
                disabled={isCreatingBrand}
                className="w-full bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {isCreatingBrand ? (
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a2 2 0 002 2h12a2 2 0 002-2v-1M16 8l-4-4m0 0L8 8m4-4v12" />
                  </svg>
                )}
                {isCreatingBrand ? "Uploading..." : "Upload Brand Logo"}
              </button>
            )}

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
              {brands.map((brand) => (
                <div key={brand.id} className="group relative bg-white border border-gray-100 rounded-xl p-6 hover:shadow-lg transition-all flex items-center justify-center">
                  <img
                    src={brand.logo}
                    alt="Brand"
                    className="max-h-16 w-auto object-contain transition-transform group-hover:scale-105"
                  />
                  <button
                    onClick={() => requestDelete("brand", brand.id, "Brand Logo")}
                    className="absolute -top-2 -right-2 bg-white text-red-500 p-2 rounded-full shadow-md border border-red-50 opacity-0 group-hover:opacity-100 transition-all hover:bg-red-50"
                  >
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                      />
                    </svg>
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* FAQ Section */}
        <div>
          <div className="space-y-5 mb-6 flex items-start justify-between">
            <h2 className="text-2xl font-semibold">Add FAQs</h2>
            <button
              onClick={openFAQModal}
              className="bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center gap-2"
              disabled={isCreatingFAQ}
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M12 4v16m8-8H4"
                />
              </svg>
              Add FAQ
            </button>
          </div>

          <div className="space-y-4">
            {faqs.map((faq) => (
              <div
                key={faq.id}
                className="bg-white rounded-lg border border-gray-200"
              >
                <div className="p-4">
                  <div className="flex items-start justify-between gap-4">
                    <button
                      onClick={() => toggleFAQExpansion(faq.id)}
                      className="flex-1 text-left"
                    >
                      <h3 className="text-lg font-medium text-gray-900 mb-2">
                        {faq.question}
                      </h3>
                      {expandedFAQs.has(faq.id) && (
                        <p className="text-gray-600 mt-2">{faq.answer}</p>
                      )}
                    </button>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => toggleFAQExpansion(faq.id)}
                        className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                      >
                        <svg
                          className={`w-5 h-5 text-gray-500 transition-transform ${expandedFAQs.has(faq.id) ? "rotate-180" : ""
                            }`}
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M19 9l-7 7-7-7"
                          />
                        </svg>
                      </button>

                      <button
                        onClick={() => openEditFAQModal(faq)}
                        className="p-2 hover:bg-blue-50 rounded-full text-blue-600 transition-colors"
                      >
                        <svg
                          className="w-5 h-5"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                          />
                        </svg>
                      </button>

                      <button
                        onClick={() => requestDelete("faq", faq.id, faq.question)}
                        className="p-2 hover:bg-red-50 rounded-full text-red-500 transition-colors"
                      >
                        <svg
                          className="w-5 h-5"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                          />
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Home Modal */}
      {isHomeModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-md">
            <div className="flex items-center justify-between p-6 border-b">
              <h3 className="text-lg font-semibold">Home Page Add Banner</h3>
              <button
                onClick={() => setIsHomeModalOpen(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>

            <div className="p-6 space-y-4">
              <div
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
                className={`border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors ${dragActive ? "border-blue-500 bg-blue-50" : "border-gray-300"
                  }`}
              >
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="hidden"
                  id="home-banner-upload"
                />
                <label htmlFor="home-banner-upload" className="cursor-pointer">
                  {bannerImagePreview ? (
                    <img
                      src={bannerImagePreview}
                      alt="Preview"
                      className="max-h-48 mx-auto rounded"
                    />
                  ) : (
                    <>
                      <p className="text-gray-500 mb-1">Click to browse or</p>
                      <p className="text-gray-500 mb-2">
                        drag and drop your files
                      </p>
                      <p className="text-gray-400 text-sm">450×450</p>
                    </>
                  )}
                </label>
              </div>

              <button
                onClick={handleAddHomeBanner}
                disabled={isCreatingHome}
                className="w-full bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors disabled:opacity-50"
              >
                {isCreatingHome ? "Uploading..." : "Add Banner"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Product Modal */}
      {isProductModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-md">
            <div className="flex items-center justify-between p-6 border-b">
              <h3 className="text-lg font-semibold">Product Page Add Banner</h3>
              <button
                onClick={() => setIsProductModalOpen(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>

            <div className="p-6 space-y-4">
              <div
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
                className={`border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors ${dragActive ? "border-blue-500 bg-blue-50" : "border-gray-300"
                  }`}
              >
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="hidden"
                  id="product-banner-upload"
                />
                <label
                  htmlFor="product-banner-upload"
                  className="cursor-pointer"
                >
                  {bannerImagePreview ? (
                    <img
                      src={bannerImagePreview}
                      alt="Preview"
                      className="max-h-48 mx-auto rounded"
                    />
                  ) : (
                    <>
                      <p className="text-gray-500 mb-1">Click to browse or</p>
                      <p className="text-gray-500 mb-2">
                        drag and drop your files
                      </p>
                      <p className="text-gray-400 text-sm">1200×150</p>
                    </>
                  )}
                </label>
              </div>

              <button
                onClick={handleAddProductBanner}
                disabled={isCreatingProduct}
                className="w-full bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors disabled:opacity-50"
              >
                {isCreatingProduct ? "Uploading..." : "Add Banner"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* FAQ Modal */}
      {isFAQModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-2xl">
            <div className="flex items-center justify-between p-6 border-b">
              <h3 className="text-lg font-semibold">
                {editingFAQId ? "Edit FAQ" : "Add FAQ"}
              </h3>
              <button
                onClick={() => setIsFAQModalOpen(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>

            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Question
                </label>
                <input
                  type="text"
                  value={faqQuestion}
                  onChange={(e) => setFaqQuestion(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter FAQ question"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Answer
                </label>
                <textarea
                  value={faqAnswer}
                  onChange={(e) => setFaqAnswer(e.target.value)}
                  rows={6}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                  placeholder="Enter FAQ answer"
                />
              </div>

              <button
                onClick={handleAddOrUpdateFAQ}
                disabled={isCreatingFAQ || isUpdatingFAQ}
                className="w-full bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors disabled:opacity-50"
              >
                {isCreatingFAQ || isUpdatingFAQ
                  ? "Saving..."
                  : editingFAQId
                    ? "Update FAQ"
                    : "Add FAQ"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Custom Delete Confirmation Modal */}
      <Dialog open={deleteConfirmOpen} onOpenChange={setDeleteConfirmOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle className="text-red-600 flex items-center gap-2">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
              Confirm Deletion
            </DialogTitle>
            <DialogDescription className="py-4 text-gray-600">
              Are you sure you want to delete <span className="font-semibold text-gray-900">{deleteData?.name || "this item"}</span>? This action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="gap-2 sm:gap-0">
            <Button variant="outline" onClick={() => setDeleteConfirmOpen(false)}>
              Cancel
            </Button>
            <Button variant="destructive" onClick={confirmDeletion}>
              Delete
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
