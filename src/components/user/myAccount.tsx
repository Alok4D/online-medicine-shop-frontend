"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { User as UserIcon, Lock, LogOut, Package, ShoppingBag, Loader2, Camera, Edit2 } from "lucide-react";
import { toast } from "sonner";
import {
  useGetMeQuery,
  useUpdateProfileMutation,
} from "@/redux/api/auth/authApi";
import { useGetMyOrdersQuery } from "@/redux/api/orders/ordersApi";
import { getErrorMessage } from "@/hooks/getErrorMessage";
import { useDispatch } from "react-redux";
import { logout } from "@/feature/user/userSlice";
import { useRouter } from "next/navigation";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import baseApi from "@/redux/api/baseApi";

interface PasswordFormData {
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
}

interface ProfileFormData {
  name: string;
  phone: string;
}

const initialPasswordState: PasswordFormData = {
  currentPassword: "",
  newPassword: "",
  confirmPassword: "",
};

export default function MyAccountPage() {
  const [isPasswordModalOpen, setIsPasswordModalOpen] = useState(false);
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);

  const [passwordFormData, setPasswordFormData] = useState<PasswordFormData>(initialPasswordState);

  const [profileFormData, setProfileFormData] = useState<ProfileFormData>({
    name: "",
    phone: "",
  });

  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  const dispatch = useDispatch();
  const router = useRouter();

  const { data: userResponse, isLoading: isUserLoading, refetch: refetchUser } = useGetMeQuery(undefined);
  const { data: ordersResponse, isLoading: isOrdersLoading } = useGetMyOrdersQuery();
  const [updateProfile, { isLoading: isUpdatingProfile }] = useUpdateProfileMutation();

  const user = userResponse?.data;
  const orders = ordersResponse?.data || [];

  useEffect(() => {
    if (user) {
      setProfileFormData({
        name: user.name || "",
        phone: user.phone || "",
      });
    }
  }, [user]);

  const handlePasswordInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setPasswordFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleProfileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setProfileFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      const url = URL.createObjectURL(file);
      setPreviewUrl(url);
    }
  };

  const handleSubmitPasswordChange = async (e: React.FormEvent) => {
    e.preventDefault();

    const { currentPassword, newPassword, confirmPassword } = passwordFormData;

    if (newPassword.length < 6) {
      toast.error("New password must be at least 6 characters long");
      return;
    }

    if (newPassword !== confirmPassword) {
      toast.error("New passwords do not match");
      return;
    }

    const formData = new FormData();
    const data = JSON.stringify({
      oldPassword: currentPassword,
      newPassword: newPassword,
    });
    formData.append("data", data);

    try {
      await updateProfile(formData).unwrap();
      await refetchUser();
      toast.success("Password changed successfully!");
      setIsPasswordModalOpen(false);
      setPasswordFormData(initialPasswordState);
    } catch (err: unknown) {
      const msg = getErrorMessage(err);
      toast.error(msg);
    }
  };

  const handleSubmitProfileUpdate = async (e: React.FormEvent) => {
    e.preventDefault();

    const formData = new FormData();
    if (selectedFile) {
      formData.append("file", selectedFile);
    }

    const data = JSON.stringify({
      name: profileFormData.name,
      phone: profileFormData.phone,
    });
    formData.append("data", data);

    try {
      await updateProfile(formData).unwrap();
      await refetchUser();
      toast.success("Profile updated successfully!");
      setIsProfileModalOpen(false);
      setSelectedFile(null);
      setPreviewUrl(null);
    } catch (err: unknown) {
      const msg = getErrorMessage(err);
      toast.error(msg);
    }
  };

  const handleLogout = () => {
    dispatch(logout());
    dispatch(baseApi.util.resetApiState());
    window.location.href = "/login";
    toast.success("Logged out successfully");
  };

  if (isUserLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-[1357px] mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">My Account</h1>
        <p className="text-gray-600 mb-8">Manage your profile and orders</p>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* LEFT SIDEBAR - Profile Info */}
          <div className="lg:col-span-4">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex flex-col items-center text-center">
                <div className="relative group">
                  <div className="w-24 h-24 rounded-full bg-blue-100 flex items-center justify-center mb-4 overflow-hidden border-2 border-white shadow-md">
                    {user?.profilePicture ? (
                      <Image
                        src={user?.profilePicture}
                        alt="Profile"
                        width={96}
                        height={96}
                        className="rounded-full object-cover"
                      />
                    ) : (
                      <UserIcon className="w-12 h-12 text-blue-600" />
                    )}
                  </div>
                </div>

                <h2 className="text-xl font-semibold text-gray-900">
                  {user?.name}
                </h2>
                <p className="text-gray-600 mt-1">{user?.email}</p>
                {user?.phone && <p className="text-gray-500 text-sm mt-1">{user.phone}</p>}

                <div className="w-full mt-6 space-y-3">
                  <button
                    onClick={() => setIsProfileModalOpen(true)}
                    className="w-full flex items-center justify-center gap-2 py-2.5 px-4 bg-white border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition font-medium"
                  >
                    <Edit2 className="w-4 h-4" />
                    Edit Profile
                  </button>

                  <button
                    onClick={() => setIsPasswordModalOpen(true)}
                    className="w-full flex items-center justify-center gap-2 py-2.5 px-4 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition"
                  >
                    <Lock className="w-5 h-5" />
                    Change Password
                  </button>

                  <button
                    onClick={handleLogout}
                    className="w-full flex items-center justify-center gap-2 py-2.5 px-4 border border-red-200 rounded-lg text-red-600 hover:bg-red-50 transition"
                  >
                    <LogOut className="w-5 h-5" />
                    Sign Out
                  </button>
                </div>

                <p className="text-sm text-gray-500 mt-6 pt-6 border-t w-full">
                  {orders.length} total orders found
                </p>
              </div>
            </div>
          </div>

          {/* MAIN CONTENT - Recent Orders + Actions */}
          <div className="lg:col-span-8 space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-semibold text-gray-900">
                Recent Orders
              </h2>
              <Link
                href="/shop/ppe"
                className="text-blue-600 hover:text-blue-800 font-medium"
              >
                Continue Shopping
              </Link>
            </div>

            {isOrdersLoading ? (
              <div className="flex justify-center py-12">
                <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
              </div>
            ) : orders.length > 0 ? (
              orders.slice(0, 3).map((order) => (
                <div
                  key={order.id}
                  className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden"
                >
                  <div className="p-5 border-b border-gray-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <p className="text-sm text-gray-600">Order #{order.ordersNumber}</p>
                      <p className="text-gray-900 font-medium mt-1">
                        Placed {new Date(order.createdAt).toLocaleDateString("en-US", {
                          month: "long",
                          day: "numeric",
                          year: "numeric"
                        })}
                      </p>
                    </div>
                    <div className="flex items-center gap-6">
                      <span className={`inline-flex px-3 py-1 rounded-full text-sm font-medium ${order.status === "DELIVERED" ? "bg-green-100 text-green-800" :
                          order.status === "PENDING" ? "bg-yellow-100 text-yellow-800" :
                            "bg-blue-100 text-blue-800"
                        }`}>
                        {order.status}
                      </span>
                      <span className="text-xl font-bold text-gray-900">
                        ${order.total.toFixed(2)}
                      </span>
                    </div>
                  </div>

                  <div className="p-5">
                    <p className="text-sm text-gray-600 mb-3">
                      {order.items.length} items
                    </p>
                    <div className="space-y-3">
                      {order.items.map((item, index) => (
                        <div key={index} className="flex items-center gap-4">
                          <div className="w-14 h-14 bg-gray-100 rounded overflow-hidden flex-shrink-0 relative">
                            <Image
                              src={item.product?.images || "/placeholder.png"}
                              alt={item.product?.name || "Product"}
                              fill
                              className="object-cover"
                            />
                          </div>
                          <div>
                            <p className="font-medium text-gray-900 text-sm sm:text-base">
                              {item.product?.name}
                            </p>
                            <p className="text-sm text-gray-600">
                              Qty: {item.quantity} × ${item.price.toFixed(2)}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center">
                <ShoppingBag className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500">You haven&rsquo;t placed any orders yet.</p>
                <Link
                  href="/shop/ppe"
                  className="inline-block mt-4 text-blue-600 font-medium hover:underline"
                >
                  Start Shopping
                </Link>
              </div>
            )}

            {/* Bottom action cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-10">
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 text-center hover:shadow-md transition">
                <Package className="w-10 h-10 text-blue-600 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900">
                  Track Orders
                </h3>
                <p className="text-gray-600 mt-1 mb-4">View your order history</p>
                <Link
                  href="/orders"
                  className="inline-block px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
                >
                  View My Orders
                </Link>
              </div>

              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 text-center hover:shadow-md transition">
                <ShoppingBag className="w-10 h-10 text-blue-600 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900">
                  Shop Products
                </h3>
                <p className="text-gray-600 mt-1 mb-4">Browse our catalog</p>
                <Link
                  href="/shop/ppe"
                  className="inline-block px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
                >
                  Shop Now
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* EDIT PROFILE MODAL */}
      <Dialog open={isProfileModalOpen} onOpenChange={setIsProfileModalOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold text-gray-900">Edit Profile</DialogTitle>
          </DialogHeader>
          <p className="text-gray-600 mb-6">Update your personal information</p>

          <form onSubmit={handleSubmitProfileUpdate} className="space-y-5">
            <div className="flex flex-col items-center mb-6">
              <div className="relative group">
                <div className="w-24 h-24 rounded-full bg-gray-100 flex items-center justify-center overflow-hidden border-4 border-white shadow-md">
                  {previewUrl ? (
                    <Image src={previewUrl} alt="Preview" width={96} height={96} className="object-cover" />
                  ) : user?.profilePicture ? (
                    <Image src={user.profilePicture} alt="Profile" width={96} height={96} className="object-cover" />
                  ) : (
                    <UserIcon className="w-10 h-10 text-gray-400" />
                  )}
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">
                    <Camera className="w-6 h-6 text-white" />
                  </div>
                  <input
                    type="file"
                    accept="image/*"
                    className="absolute inset-0 opacity-0 cursor-pointer"
                    onChange={handleFileChange}
                  />
                </div>
                <div className="absolute -right-1 -bottom-1 bg-blue-600 p-1.5 rounded-full text-white shadow-sm">
                  <Camera className="w-3.5 h-3.5" />
                </div>
              </div>
              <p className="text-xs text-gray-500 mt-2">Click to change photo</p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
              <input
                type="text"
                name="name"
                value={profileFormData.name}
                onChange={handleProfileInputChange}
                placeholder="Enter your name"
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
              <input
                type="tel"
                name="phone"
                value={profileFormData.phone}
                onChange={handleProfileInputChange}
                placeholder="Enter phone number"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition"
              />
            </div>

            <button
              type="submit"
              disabled={isUpdatingProfile}
              className="w-full bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700 disabled:bg-blue-400 transition flex items-center justify-center gap-2"
            >
              {isUpdatingProfile && <Loader2 className="w-4 h-4 animate-spin" />}
              {isUpdatingProfile ? "Saving..." : "Update Profile"}
            </button>
          </form>
        </DialogContent>
      </Dialog>

      {/* CHANGE PASSWORD MODAL */}
      <Dialog open={isPasswordModalOpen} onOpenChange={setIsPasswordModalOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold text-gray-900">Change Password</DialogTitle>
          </DialogHeader>
          <p className="text-gray-600 mb-6">Update your account password</p>

          <form onSubmit={handleSubmitPasswordChange} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Current password</label>
              <input
                type="password"
                name="currentPassword"
                value={passwordFormData.currentPassword}
                onChange={handlePasswordInputChange}
                placeholder="Enter current password"
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Enter new password</label>
              <input
                type="password"
                name="newPassword"
                value={passwordFormData.newPassword}
                onChange={handlePasswordInputChange}
                placeholder="At least 6 characters"
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Confirm password</label>
              <input
                type="password"
                name="confirmPassword"
                value={passwordFormData.confirmPassword}
                onChange={handlePasswordInputChange}
                placeholder="Repeat new password"
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition"
              />
            </div>

            <button
              type="submit"
              disabled={isUpdatingProfile}
              className="w-full bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700 disabled:bg-blue-400 transition flex items-center justify-center gap-2"
            >
              {isUpdatingProfile && <Loader2 className="w-4 h-4 animate-spin" />}
              {isUpdatingProfile ? "Saving..." : "Save Changes"}
            </button>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
