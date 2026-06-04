import { useState, useMemo } from "react";
import { Star, AlertCircle, Loader2, User, Clock } from "lucide-react";
import { cn } from "@/lib/utils";
import { useAddReviewMutation, useGetReviewsQuery } from "@/redux/api/review/reviewApi";
import { toast } from "sonner";
import { getErrorMessage } from "@/hooks/getErrorMessage";
import Cookies from "js-cookie";

export interface IReview {
  id: string;
  rating: number;
  comment: string;
  userId: string;
  productId: string;
  createdAt: string;
  user: {
    name: string;
    profilePicture: string;
  };
}

interface ProductDescriptionAndReviewsProps {
  productId: string;
  description: string;
  specifications?: string;
}

export function ProductDescriptionAndReviews({
  productId,
  description,
  specifications,
}: ProductDescriptionAndReviewsProps) {
  const [activeTab, setActiveTab] = useState<"description" | "specifications" | "reviews">("description");
  const [rating, setRating] = useState(5);
  const [reviewText, setReviewText] = useState("");
  const [reviewFilter, setReviewFilter] = useState<"all" | "5star">("all");

  const { data: reviewsResponse, isLoading: isReviewsLoading } = useGetReviewsQuery(productId);
  const [addReview, { isLoading: isSubmitting }] = useAddReviewMutation();

  const reviews = (reviewsResponse?.data || []) as IReview[];
  const reviewCount = reviews.length;

  const { averageRating, ratingDistribution } = useMemo(() => {
    if (reviews.length === 0) {
      return {
        averageRating: 0,
        ratingDistribution: { "5": 0, "4": 0, "3": 0, "2": 0, "1": 0 }
      };
    }

    const distribution = { "5": 0, "4": 0, "3": 0, "2": 0, "1": 0 };
    let totalRating = 0;

    reviews.forEach((review) => {
      const r = Math.round(review.rating).toString() as keyof typeof distribution;
      if (distribution[r] !== undefined) {
        distribution[r]++;
      }
      totalRating += review.rating;
    });

    return {
      averageRating: totalRating / reviews.length,
      ratingDistribution: distribution
    };
  }, [reviews]);

  const maxRatingCount = Math.max(...Object.values(ratingDistribution), 1);

  const filteredReviews = useMemo(() => {
    if (reviewFilter === "all") return reviews;
    return reviews.filter(r => Math.round(r.rating) === 5);
  }, [reviews, reviewFilter]);

  const handleReviewSubmit = async () => {
    if (!reviewText.trim()) {
      toast.error("Please enter a review comment");
      return;
    }

    try {
      await addReview({
        productId,
        data: {
          rating,
          comment: reviewText.trim()
        }
      }).unwrap();
      toast.success("Review submitted successfully");
      setReviewText("");
      setRating(5);
    } catch (error) {
      toast.error(getErrorMessage(error));
    }
  };



  const isLoggedIn = !!Cookies.get("accessToken");

  return (
    <div className="bg-white rounded-xl overflow-hidden mt-6 shadow-sm border border-gray-100">
      {/* Tab Bar */}
      <div className="flex border-b border-gray-100">
        <button
          onClick={() => setActiveTab("description")}
          className={cn(
            "flex-1 px-6 py-4 text-base font-semibold transition-all relative",
            activeTab === "description"
              ? "text-[#006CF9] border-b-2 border-[#006CF9] bg-blue-50/30"
              : "text-gray-500 hover:text-gray-700 hover:bg-gray-50"
          )}
        >
          Description
        </button>
        {specifications && (
          <button
            onClick={() => setActiveTab("specifications")}
            className={cn(
              "flex-1 px-6 py-4 text-base font-semibold transition-all relative",
              activeTab === "specifications"
                ? "text-[#006CF9] border-b-2 border-[#006CF9] bg-blue-50/30"
                : "text-gray-500 hover:text-gray-700 hover:bg-gray-50"
            )}
          >
            Specification
          </button>
        )}
        <button
          onClick={() => setActiveTab("reviews")}
          className={cn(
            "flex-1 px-6 py-4 text-base font-semibold transition-all relative",
            activeTab === "reviews"
              ? "text-[#006CF9] border-b-2 border-[#006CF9] bg-blue-50/30"
              : "text-gray-500 hover:text-gray-700 hover:bg-gray-50"
          )}
        >
          Reviews ({reviewCount})
        </button>
      </div>

      {/* Content Area */}
      <div className="p-6 lg:p-10">
        {activeTab === "description" && (
          <div className="animate-in fade-in duration-300">
            <h3 className="text-xl font-bold text-gray-900 mb-6">Product Description</h3>
            <div className="prose prose-blue max-w-none text-gray-700">
              {description.split('\n').map((line, i) => (
                <p key={i} className="mb-4 leading-relaxed">{line}</p>
              ))}
            </div>
          </div>
        )}

        {activeTab === "specifications" && (
          <div className="animate-in fade-in duration-300">
            <h3 className="text-xl font-bold text-gray-900 mb-6">Technical Specifications</h3>
            {specifications ? (
              <div className="prose prose-blue max-w-none text-gray-700">
                {specifications.split('\n').map((line, i) => (
                  <p key={i} className="mb-2 leading-relaxed">{line}</p>
                ))}
              </div>
            ) : (
              <div className="text-gray-500 italic">No specifications available for this product.</div>
            )}
          </div>
        )}

        {activeTab === "reviews" && (
          <div className="space-y-12 animate-in fade-in duration-300">
            {/* Top Section: Customer Reviews Summary & Rating Distribution */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 bg-gray-50/50 p-8 rounded-2xl border border-gray-100">
              {/* Left Column: Customer Reviews Summary */}
              <div className="flex flex-col items-center lg:items-start text-center lg:text-left">
                <h3 className="text-xl font-bold text-gray-900 mb-6">Customer Overall Rating</h3>
                <div className="flex flex-col items-center lg:items-start gap-4">
                  <div className="text-6xl font-black text-[#006CF9]">
                    {averageRating > 0 ? averageRating.toFixed(1) : "0.0"}
                  </div>
                  <div className="flex items-center gap-1.5">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        className={cn(
                          "h-6 w-6 transition-all",
                          star <= Math.round(averageRating)
                            ? "fill-yellow-400 text-yellow-400"
                            : "fill-gray-200 text-gray-200"
                        )}
                      />
                    ))}
                  </div>
                  <p className="text-base font-medium text-gray-500">
                    Based on {reviewCount} verified reviews
                  </p>
                </div>
              </div>

              {/* Right Column: Rating Distribution */}
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-6">Rating Distribution</h3>
                <div className="space-y-4">
                  {(["5", "4", "3", "2", "1"] as const).map((ratingKey) => {
                    const count = ratingDistribution[ratingKey];
                    const percentage = reviewCount > 0 ? (count / reviewCount) * 100 : 0;

                    return (
                      <div key={ratingKey} className="flex items-center gap-4">
                        <div className="flex items-center gap-1 w-12 shrink-0">
                          <span className="text-sm font-bold text-gray-700">{ratingKey}</span>
                          <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                        </div>
                        <div className="flex-1 h-2.5 bg-gray-200 rounded-full overflow-hidden shadow-inner">
                          <div
                            className="h-full bg-[#006CF9] rounded-full transition-all duration-500 ease-out"
                            style={{ width: `${percentage}%` }}
                          />
                        </div>
                        <span className="text-sm font-semibold text-gray-500 min-w-[30px] text-right">
                          {count}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Bottom Section: Write Reviews */}
            <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm transition-all hover:shadow-md">
              <h3 className="text-xl font-bold text-gray-900 mb-6">Write a Review</h3>
              {!isLoggedIn ? (
                <div className="flex flex-col items-center justify-center py-6 text-center">
                  <p className="text-gray-600 mb-4 font-medium">Please sign in to share your thoughts about this product.</p>
                  <button
                    onClick={() => window.location.href = '/login'}
                    className="bg-[#006CF9] text-white font-bold py-3 px-8 rounded-xl hover:bg-[#0058cc] transition-all transform hover:scale-[1.02] active:scale-[0.98]"
                  >
                    Sign in to write a review
                  </button>
                </div>
              ) : (
                <div className="space-y-6">
                  <div className="flex flex-col gap-3">
                    <label className="text-base font-bold text-gray-700">How would you rate it?</label>
                    <div className="flex gap-2">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <button
                          key={s}
                          onClick={() => setRating(s)}
                          className="transition-transform active:scale-90"
                        >
                          <Star
                            className={cn(
                              "h-8 w-8 transition-colors",
                              s <= rating ? "fill-yellow-400 text-yellow-400" : "fill-none text-gray-300 hover:text-yellow-200"
                            )}
                          />
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="flex flex-col gap-3">
                    <label className="text-base font-bold text-gray-700">Write your feedback</label>
                    <textarea
                      value={reviewText}
                      onChange={(e) => setReviewText(e.target.value)}
                      placeholder="What did you like or dislike?"
                      className="w-full h-32 px-5 py-4 border border-gray-200 rounded-xl resize-none outline-none focus:ring-2 focus:ring-blue-100 focus:border-[#006CF9] text-gray-900 placeholder:text-gray-400 transition-all"
                    />
                  </div>
                  <div className="flex justify-end">
                    <button
                      onClick={handleReviewSubmit}
                      disabled={isSubmitting}
                      className="bg-[#006CF9] text-white font-bold py-4 px-10 rounded-xl hover:bg-[#0058cc] transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 shadow-lg shadow-blue-100"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="h-5 w-5 animate-spin" />
                          <span>Submitting...</span>
                        </>
                      ) : (
                        "Submit Review"
                      )}
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Reviews List */}
            <div className="space-y-8">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-gray-100 pb-6">
                <h3 className="text-xl font-bold text-gray-900">Recent Customer Reviews</h3>
                <div className="flex items-center gap-3">
                  <span className="text-sm font-bold text-gray-500 uppercase tracking-wider">Filter :</span>
                  <div className="flex gap-2 bg-gray-100 p-1 rounded-full">
                    <button
                      type="button"
                      onClick={() => setReviewFilter("all")}
                      className={cn(
                        "px-5 py-2 rounded-full text-sm font-bold transition-all",
                        reviewFilter === "all"
                          ? "bg-white text-[#006CF9] shadow-sm"
                          : "text-gray-500 hover:text-gray-700"
                      )}
                    >
                      All Reviews
                    </button>
                    <button
                      type="button"
                      onClick={() => setReviewFilter("5star")}
                      className={cn(
                        "px-5 py-2 rounded-full text-sm font-bold transition-all",
                        reviewFilter === "5star"
                          ? "bg-white text-[#006CF9] shadow-sm"
                          : "text-gray-500 hover:text-gray-700"
                      )}
                    >
                      5 Star Only
                    </button>
                  </div>
                </div>
              </div>

              {isReviewsLoading ? (
                <div className="flex items-center justify-center py-20">
                  <Loader2 className="h-10 w-10 animate-spin text-[#006CF9]" />
                </div>
              ) : filteredReviews.length > 0 ? (
                <div className="grid grid-cols-1 gap-6">
                  {filteredReviews.map((review) => (
                    <div key={review.id} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all group">
                      <div className="flex items-start gap-4">
                        <div className="relative h-14 w-14 rounded-full overflow-hidden bg-blue-50 border-2 border-white shadow-sm ring-1 ring-gray-100 shrink-0">
                          {review.user?.profilePicture ? (
                            <img src={review.user.profilePicture} alt={review.user.name} className="h-full w-full object-cover" />
                          ) : (
                            <div className="h-full w-full flex items-center justify-center text-blue-600">
                              <User className="h-7 w-7" />
                            </div>
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                            <h4 className="text-lg font-bold text-gray-900 truncate">{review.user?.name || "Verified Customer"}</h4>
                            <div className="flex items-center gap-3 shrink-0">
                              <div className="flex gap-1">
                                {[1, 2, 3, 4, 5].map((s) => (
                                  <Star
                                    key={s}
                                    className={cn(
                                      "h-4 w-4",
                                      s <= review.rating ? "fill-yellow-400 text-yellow-400" : "fill-none text-gray-200"
                                    )}
                                  />
                                ))}
                              </div>
                              <div className="flex items-center gap-1.5 text-gray-400 text-xs font-medium">
                                <Clock className="h-3.5 w-3.5" />
                                <span>{new Date(review.createdAt).toLocaleDateString()}</span>
                              </div>
                            </div>
                          </div>
                          <p className="text-gray-700 leading-relaxed text-base italic">&quot;{review.comment}&quot;</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="rounded-3xl border-2 border-dashed border-gray-200 bg-gray-50/50 flex items-center justify-center py-24 group transition-all hover:bg-white hover:border-blue-100">
                  <div className="flex flex-col items-center text-center gap-4 max-w-xs">
                    <div className="h-16 w-16 rounded-full bg-white border border-gray-200 flex items-center justify-center text-gray-300 shadow-sm group-hover:scale-110 transition-transform">
                      <AlertCircle className="h-8 w-8" />
                    </div>
                    <div className="space-y-1">
                      <p className="text-lg font-bold text-gray-900">No reviews found</p>
                      <p className="text-sm text-gray-500 leading-relaxed">
                        Be the first to review this product and help others make a better choice!
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

