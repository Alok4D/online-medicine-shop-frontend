
"use client";

import { useState, FormEvent, useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Search, User, ShoppingCart, Phone, Menu, X, ChevronDown, ExternalLink } from "lucide-react";
import { Input } from "@/components/ui/input";
import { useGetCategoriesQuery } from "@/redux/api/category/categoryApi";
import { useGetMe } from "@/hooks/useGetMe";
import { useGetMeQuery } from "@/redux/api/auth/authApi";
import { useGetCartQuery, useMergeCartMutation } from "@/redux/api/cart/cartApi";
import { getGuestCart, clearGuestCart } from "@/lib/cartUtils";
import { cn } from "@/lib/utils";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/redux/store";
import { logout } from "@/feature/user/userSlice";

export function LandingHeader() {

    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
    const [mobileProfileDropdownOpen, setMobileProfileDropdownOpen] = useState(false);
    const [activeMobileSubmenu, setActiveMobileSubmenu] = useState<string | null>(null);
    // Get user from Redux state
    const reduxUser = useSelector((state: RootState) => state.user.user);
    const hasAccessToken = useSelector((state: RootState) => !!state.user.accessToken);

    // Fetch user data from API if we have a token
    const { data: currentUser, isLoading } = useGetMeQuery(undefined, {
        skip: !hasAccessToken, // Skip query if no token in Redux
        refetchOnMountOrArgChange: true,
    });

    // Use API user data if available, otherwise fall back to Redux user
    const user = currentUser?.data || reduxUser;
    // console.log(user?.profilePicture)

    const [searchTerm, setSearchTerm] = useState("");
    const router = useRouter();

    // Fetch categories from API
    const { data: categoriesResponse, isLoading: isLoadingCategories } = useGetCategoriesQuery();
    const categories = categoriesResponse?.data || [];

    // Fetch cart to get item count
    const { data: cartResponse } = useGetCartQuery(undefined, { skip: !user });
    const [guestCartCount, setGuestCartCount] = useState(0);

    // Sync guest cart count
    useEffect(() => {
        const updateCount = () => {
            const guestCart = getGuestCart();
            setGuestCartCount(guestCart.length);
        };

        const handleStorageChange = (e: StorageEvent) => {
            if (e.key === "cart") updateCount();
        };

        updateCount();
        window.addEventListener("guestCartUpdated", updateCount);
        window.addEventListener("storage", handleStorageChange);

        return () => {
            window.removeEventListener("guestCartUpdated", updateCount);
            window.removeEventListener("storage", handleStorageChange);
        };
    }, []);

    const cartItemsCount = user ? (cartResponse?.data?.items?.length || 0) : guestCartCount;

    const [mergeCart] = useMergeCartMutation();

    // Effect to merge guest cart when user logs in
    useEffect(() => {
        const syncCart = async () => {
            if (user) {
                const guestCart = getGuestCart();
                if (guestCart.length > 0) {
                    try {
                        await mergeCart({ items: guestCart }).unwrap();
                        clearGuestCart();
                    } catch (error) {
                        console.error("Cart merge failed", error);
                    }
                }
            }
        };
        syncCart();
    }, [user, mergeCart]);


    // Build menu items: "All Product" first, then Digital Health, then categories
    const resCategory = categories.find(cat => cat.name.toLowerCase().includes("respiratory") && cat.isActive);
    const oxyCategory = categories.find(cat => cat.name.toLowerCase().includes("oxygen concentrator") && cat.isActive);
    const aiCategory = categories.find(cat => cat.name.toLowerCase().includes("ai-powered devices") && cat.isActive);
    const dhCategory = categories.find(cat => cat.name.toLowerCase().includes("digital health") && cat.isActive);

    const menuItems = [
        { name: "All Products", route: "/shop/ppe", categoryId: "all-products" },
        {
            name: "Digital Health",
            route: "#",
            categoryId: "digital-health",
            subItems: [
                { 
                    name: "AI-powered Devices", 
                    route: aiCategory ? `/shop/ppe?categoryId=${aiCategory.id}` : "/shop/digital-health/ai-devices" 
                },
                { name: "eeMeds Wellness Platform", route: "https://www.figma.com/design/QqGRXig7sOuLtFD6OaNBWH/Ai-wellness-app?node-id=0-1&p=f&t=YFUHuu4mIFdObjWY-0", isExternal: true },
                { name: "eeTelehealth Connect Platform", route: "https://ee-telehealth-connect.onrender.com/login", isExternal: true },
            ]
        },
        ...categories
            .filter((cat) => {
                const name = cat.name.toLowerCase();
                return cat.isActive && 
                       !name.includes("oxygen concentrator") && 
                       !name.includes("ai-powered devices") && 
                       !name.includes("digital health");
            })
            .map((cat) => {
                // If this is the respiratory category and we found an oxygen category, nest it
                if (cat.id === resCategory?.id && oxyCategory) {
                    return {
                        name: cat.name,
                        route: "#",
                        categoryId: cat.id,
                        subItems: [
                            { name: oxyCategory.name, route: `/shop/ppe?categoryId=${oxyCategory.id}` }
                        ]
                    };
                }
                return {
                    name: cat.name,
                    route: `/shop/ppe?categoryId=${cat.id}`,
                    categoryId: cat.id,
                };
            }),
    ];

    // Handle search form submission
    const handleSearch = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (searchTerm.trim()) {
            router.push(`/shop/ppe?searchTerm=${encodeURIComponent(searchTerm.trim())}`);
            setSearchTerm("");
        }
    };

    // Handle search input enter key
    const handleSearchKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === "Enter") {
            e.preventDefault();
            if (searchTerm.trim()) {
                router.push(`/shop/ppe?searchTerm=${encodeURIComponent(searchTerm.trim())}`);
                setSearchTerm("");
            }
        }
    };

    const dispatch = useDispatch();

    const handleLogout = () => {
        dispatch(logout());
        setProfileDropdownOpen(false);
        setMobileProfileDropdownOpen(false);
        window.location.href = "/login";
        router.refresh();
    };

    const isAdmin = user?.role === "ADMIN" || user?.role === "SUPERADMIN";
    const dashboardRoute = isAdmin ? "/dashboard" : "/my-account";
    const dashboardLabel = isAdmin ? "Admin Dashboard" : "My Account";

    return (
        <header className="w-full bg-white">
            {/* Top Information Bar - Blue Background */}
            <div className="w-full bg-[#1A75FF] text-white py-2">
                <div className="max-w-[1357px] mx-auto flex flex-col sm:flex-row items-center sm:justify-between gap-3 text-xs sm:text-sm">

                    {/* Left Text */}
                    <div className="text-center sm:text-left font-medium">
                        Save 25% On Your First Autoship Order
                    </div>

                    {/* Right Info */}
                    <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-3">

                        <span className="hidden sm:inline">
                            Online since 2012
                        </span>

                        <span className="hidden sm:inline text-gray-400">
                            |
                        </span>

                        <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                            <Phone className="h-4 w-4 shrink-0" />
                            <span>+1-800-305-6069</span>
                            <span className="hidden sm:inline">|</span>
                            <span>+1-678-385-6106</span>
                        </div>

                    </div>
                </div>

            </div>

            {/* Main Header Section - White Background */}
            <div className="w-full bg-white py-4">
                <div className="max-w-[1357px] mx-auto flex flex-col lg:flex-row items-center justify-between gap-4 lg:gap-6">
                    {/* Left: Logo Area */}
                    <div className="flex lg:flex-col flex-row justify-between lg:w-auto w-full items-center lg:items-start">
                        <Link href="/" className="flex flex-col items-center">
                            <Image
                                src="/Gemini_Generated_Image_oip4jooip4jooip4 copy.png"
                                alt="E & E Medicals Logo"
                                width={70}
                                height={70}
                                className="object-contain w-16 h-16 md:w-17 md:h-17 lg:w-[85px] lg:h-[85px]"
                                priority
                            />
                        </Link>
                        <div className=" lg:hidden flex items-center gap-4 md:gap-6 min-w-fit ">
                            <div className="flex items-center gap-2 cursor-pointer hover:opacity-80 transition-opacity">
                                <User className="h-5 w-5 text-gray-900" />
                                <Link href="/login" >
                                    <span className="inline text-gray-900 font-medium">
                                        Sign In
                                    </span>
                                </Link>
                            </div>
                            <Link
                                href="/cart"
                                className="relative cursor-pointer hover:opacity-80 transition-opacity"
                            >
                                <ShoppingCart className="h-5 w-5 text-gray-900" />
                                {cartItemsCount > 0 && (
                                    <span className="absolute -top-2 -right-2 bg-red-500 text-white text-[10px] font-bold rounded-full h-4 w-4 flex items-center justify-center">
                                        {cartItemsCount > 99 ? "99+" : cartItemsCount}
                                    </span>
                                )}
                            </Link>
                            {/* Mobile Menu Button */}
                            <button
                                onClick={() => setMobileMenuOpen(true)}
                                className="lg:hidden p-2 hover:bg-gray-100 rounded transition-colors"
                                aria-label="Open menu"
                            >
                                <Menu className="h-6 w-6 text-gray-900" />
                            </button>
                        </div>
                    </div>

                    {/* Center: Search Bar */}
                    <div className="flex-1 w-full lg:max-w-2xl mx-0 lg:mx-4">
                        <form onSubmit={handleSearch} className="relative">
                            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
                            <Input
                                type="search"
                                placeholder="Search products"
                                className="pl-10 w-full border-gray-300 rounded-md h-10"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                onKeyDown={handleSearchKeyDown}
                            />
                        </form>
                    </div>

                    {/* Desktop Right: User & Cart Icons */}
                    <div className="lg:flex hidden items-center gap-4 md:gap-6 min-w-fit">
                        {user ? (
                            <div className="relative hidden md:block">
                                <button
                                    onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
                                    className="flex items-center cursor-pointer gap-3 hover:bg-gray-50 rounded-lg px-4 py-2 transition-all"
                                >
                                    <div className="text-left">
                                        <Image
                                            src={user?.profilePicture || "/icon/landing-logo.png"}
                                            alt="User Profile Picture"
                                            width={40}
                                            height={40}
                                            className="rounded-full"
                                        />
                                        {/* <p className="font-medium text-sm text-gray-900">
                      {user?.name || (user?.email || "User").split?.("@")?.[0] || "User"}
                    </p> */}
                                    </div>
                                    <svg
                                        className={`w-4 h-4 text-gray-400 cursor-pointer transition-transform ${profileDropdownOpen ? "rotate-180" : ""}`}
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                    </svg>
                                </button>

                                {/* Desktop Dropdown */}
                                {profileDropdownOpen && (
                                    <>
                                        <div className="fixed inset-0 z-40" onClick={() => setProfileDropdownOpen(false)} />
                                        <div className="absolute right-0 mt-3 w-64 bg-white border border-gray-200 rounded-lg shadow-xl overflow-hidden z-50">
                                            <div className="p-4 border-b border-gray-200">
                                                <p className="text-gray-900 font-semibold text-lg">
                                                    {user?.name || "User"}
                                                </p>
                                                <p className="text-gray-500 text-sm truncate">{user?.email}</p>
                                                <span
                                                    className={`inline-block mt-2 px-3 py-1 rounded-full text-xs font-medium ${isAdmin
                                                        ? "bg-red-100 text-red-700 border border-red-200"
                                                        : "bg-blue-100 text-blue-700 border border-blue-200"
                                                        }`}
                                                >
                                                    {isAdmin ? "Administrator" : "User"}
                                                </span>
                                            </div>
                                            <div className="py-2">
                                                <button
                                                    onClick={() => {
                                                        router.push(dashboardRoute);
                                                        setProfileDropdownOpen(false);
                                                    }}
                                                    className="w-full px-5 py-3 text-left text-gray-900 cursor-pointer hover:bg-gray-50 transition-all flex items-center gap-3"
                                                >
                                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                                                    </svg>
                                                    {dashboardLabel}
                                                </button>
                                                <button
                                                    onClick={handleLogout}
                                                    className="w-full px-5 py-3 text-left text-red-600 cursor-pointer hover:bg-red-50 transition-all flex items-center gap-3 border-t border-gray-100"
                                                >
                                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                                                    </svg>
                                                    Sign Out
                                                </button>
                                            </div>
                                        </div>
                                    </>
                                )}
                            </div>
                        ) : (
                            <div className="flex items-center gap-2 cursor-pointer hover:opacity-80 transition-opacity">
                                <User className="h-5 w-5 text-gray-900" />
                                <Link href="/login">
                                    <span className="inline text-gray-900 font-medium">Sign In</span>
                                </Link>
                            </div>
                        )}

                        <Link
                            href="/cart"
                            className="relative cursor-pointer hover:opacity-80 transition-opacity"
                        >
                            <ShoppingCart className="h-5 w-5 text-gray-900" />
                            {cartItemsCount > 0 && (
                                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-[10px] font-bold rounded-full h-4 w-4 flex items-center justify-center">
                                    {cartItemsCount > 99 ? "99+" : cartItemsCount}
                                </span>
                            )}
                        </Link>
                    </div>
                </div>
            </div>

            {/* Navigation Bar OF CATEGORIES */}
            <div className="w-full bg-white border border-gray-200 relative">
                <div className="max-w-8xl w-[95%] mx-auto relative group/nav">
                    <nav
                        className="hidden lg:flex items-center justify-center flex-wrap gap-x-4 gap-y-2 xl:gap-x-8 py-4"
                    >
                        {isLoadingCategories ? (
                            <div className="text-gray-500 text-sm">Loading categories...</div>
                        ) : (
                            menuItems.map((item, index) => (
                                <div key={item.categoryId} className="relative group">
                                    {item.subItems ? (
                                        <>
                                            <button
                                                className="flex items-center gap-1 text-gray-900 hover:text-[#1A75FF] transition-colors text-sm md:text-base whitespace-nowrap font-normal cursor-pointer py-2"
                                            >
                                                {item.name}
                                                <ChevronDown className="h-4 w-4 transition-transform group-hover:rotate-180" />
                                            </button>
                                            <div className="absolute left-0 mt-0 w-64 bg-white border border-gray-100 shadow-xl py-2 invisible group-hover:visible opacity-0 group-hover:opacity-100 transition-all duration-200 z-50 rounded-lg">
                                                {item.subItems.map((subItem) => (
                                                    subItem.isExternal ? (
                                                        <a
                                                            key={subItem.name}
                                                            href={subItem.route}
                                                            target="_blank"
                                                            rel="noopener noreferrer"
                                                            className="flex items-center justify-between px-4 py-2 text-sm text-gray-700 hover:bg-blue-50 hover:text-[#1A75FF] transition-colors"
                                                        >
                                                            {subItem.name}
                                                            <ExternalLink className="h-3 w-3" />
                                                        </a>
                                                    ) : (
                                                        <Link
                                                            key={subItem.name}
                                                            href={subItem.route}
                                                            className="block px-4 py-2 text-sm text-gray-700 hover:bg-blue-50 hover:text-[#1A75FF] transition-colors"
                                                        >
                                                            {subItem.name}
                                                        </Link>
                                                    )
                                                ))}
                                            </div>
                                        </>
                                    ) : (
                                        <Link
                                            href={item.route}
                                            className="text-gray-900 hover:text-[#1A75FF] transition-colors text-sm md:text-base whitespace-nowrap font-normal py-2"
                                        >
                                            {item.name}
                                        </Link>
                                    )}
                                </div>
                            ))
                        )}
                    </nav>
                </div>
            </div>

            {/* Mobile Sidebar Menu */}
            {mobileMenuOpen && (
                <>
                    <div
                        className="fixed inset-0 bg-black/50 z-40 lg:hidden animate-in fade-in duration-300"
                        onClick={() => setMobileMenuOpen(false)}
                    />
                    <div className="fixed left-0 top-0 h-full w-64 bg-white z-50 shadow-xl transform transition-transform duration-300 ease-in-out lg:hidden animate-in slide-in-from-left">
                        <div className="flex flex-col h-full">
                            <div className="flex items-center justify-between px-4 border-b">
                                <div className="flex flex-col items-center">
                                    <Image
                                        src="/Gemini_Generated_Image_oip4jooip4jooip4 copy.png"
                                        alt="Logo"
                                        width={70}
                                        height={70}
                                        className="object-contain my-2"
                                    />
                                </div>
                                <button
                                    onClick={() => setMobileMenuOpen(false)}
                                    className="p-2 hover:bg-gray-100 rounded"
                                    aria-label="Close menu"
                                >
                                    <X className="h-6 w-6 text-gray-900" />
                                </button>
                            </div>

                            <nav className="flex-1 overflow-y-auto py-4">
                                <ul className="space-y-1 px-4">
                                    {isLoadingCategories ? (
                                        <li className="py-3 px-4 text-gray-500 text-sm">Loading categories...</li>
                                    ) : (
                                        menuItems.map((item) => (
                                            <li key={item.categoryId}>
                                                {item.subItems ? (
                                                    <div className="flex flex-col">
                                                        <button
                                                            onClick={() => setActiveMobileSubmenu(activeMobileSubmenu === item.categoryId ? null : item.categoryId)}
                                                            className="flex items-center justify-between w-full py-3 px-4 text-gray-900 hover:bg-gray-50 transition-colors rounded-md text-base"
                                                        >
                                                            {item.name}
                                                            <ChevronDown className={cn("h-4 w-4 transition-transform", activeMobileSubmenu === item.categoryId && "rotate-180")} />
                                                        </button>
                                                        {activeMobileSubmenu === item.categoryId && (
                                                            <ul className="bg-gray-50 mt-1 rounded-md overflow-hidden">
                                                                {item.subItems.map((subItem) => (
                                                                    <li key={subItem.name}>
                                                                        {subItem.isExternal ? (
                                                                            <a
                                                                                href={subItem.route}
                                                                                target="_blank"
                                                                                rel="noopener noreferrer"
                                                                                className="flex items-center justify-between py-2 px-8 text-sm text-gray-700 hover:bg-blue-50"
                                                                            >
                                                                                {subItem.name}
                                                                                <ExternalLink className="h-3 w-3" />
                                                                            </a>
                                                                        ) : (
                                                                            <Link
                                                                                href={subItem.route}
                                                                                onClick={() => setMobileMenuOpen(false)}
                                                                                className="block py-2 px-8 text-sm text-gray-700 hover:bg-blue-50"
                                                                            >
                                                                                {subItem.name}
                                                                            </Link>
                                                                        )}
                                                                    </li>
                                                                ))}
                                                            </ul>
                                                        )}
                                                    </div>
                                                ) : (
                                                    <Link
                                                        href={item.route}
                                                        onClick={() => setMobileMenuOpen(false)}
                                                        className="block py-3 px-4 text-gray-900 hover:bg-[#1A75FF] hover:text-white transition-colors rounded-md text-base"
                                                    >
                                                        {item.name}
                                                    </Link>
                                                )}
                                            </li>
                                        ))
                                    )}
                                </ul>
                            </nav>

                            <div className="p-4 border-t">
                                <div className="flex items-center gap-2 text-sm text-gray-600 mb-2">
                                    <Phone className="h-4 w-4" />
                                    <span>+1 126-316-0162</span>
                                </div>
                                <p className="text-xs text-gray-500">Online since 2002</p>
                            </div>
                        </div>
                    </div>
                </>
            )}
        </header>
    );
}