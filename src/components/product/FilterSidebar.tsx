"use client";

import { useState, useEffect, useMemo } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { ChevronDown, ChevronUp, RotateCcw, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { useGetCategoriesQuery } from "@/redux/api/category/categoryApi";
import { useGetAllBrandsQuery } from "@/redux/api/brand/brandsApi";
import { useGetProductsQuery } from "@/redux/api/product/productApi";

interface FilterSectionProps {
  title: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
}

function FilterSection({ title, children, defaultOpen = true }: FilterSectionProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div className="border-b border-gray-200 pb-4 mb-4 last:border-b-0 last:mb-0">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between text-left mb-3"
      >
        <h3 className="text-sm font-semibold text-gray-900">{title}</h3>
        {isOpen ? (
          <ChevronUp className="h-4 w-4 text-gray-500" />
        ) : (
          <ChevronDown className="h-4 w-4 text-gray-500" />
        )}
      </button>
      {isOpen && <div className="space-y-2">{children}</div>}
    </div>
  );
}

interface FilterSidebarProps {
  className?: string;
}

export function FilterSidebar({ className }: FilterSidebarProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [priceRange, setPriceRange] = useState<number>(0);
  const [inStockOnly, setInStockOnly] = useState<boolean>(false);

  // Get current filters from URL
  const currentCategoryId = searchParams.get("categoryId") || "";
  const currentBrandIds = searchParams.get("brandId")?.split(",").filter(Boolean) || [];
  const currentMinPrice = searchParams.get("minPrice");
  const currentMaxPrice = searchParams.get("maxPrice");
  const currentInStock = searchParams.get("inStock");

  // Discovery query: fetch products for current selected category to find its brands
  const { data: categoryProductsResponse } = useGetProductsQuery(
    { categoryId: currentCategoryId, limit: 500 },
    { skip: !currentCategoryId }
  );

  // Global discovery (cached) to handle initial brand/category relationship
  const { data: globalDiscovery } = useGetProductsQuery({ limit: 500 }, { skip: !!currentCategoryId });

  // Build a mapping of which brands belong to which categories
  const categoryToBrandsMap = useMemo(() => {
    const map: Record<string, Set<string>> = {};
    const dataSource = categoryProductsResponse?.data || globalDiscovery?.data;

    if (dataSource) {
      dataSource.forEach((product) => {
        if (!map[product.categoryId]) {
          map[product.categoryId] = new Set();
        }
        map[product.categoryId].add(product.brandId);
      });
    }
    return map;
  }, [categoryProductsResponse, globalDiscovery]);

  // Determine which brands should be enabled AND checked based on the selected category
  const brandsFromSelectedCategory = useMemo(() => {
    const set = new Set<string>();
    if (currentCategoryId) {
      const brandsInCat = categoryToBrandsMap[currentCategoryId];
      if (brandsInCat) {
        brandsInCat.forEach((bId: string) => set.add(bId));
      }
    }
    return set;
  }, [currentCategoryId, categoryToBrandsMap]);

  const isCategorySelected = !!currentCategoryId;

  // Fetch categories and brands from API
  const { data: categoriesResponse, isLoading: isLoadingCategories } = useGetCategoriesQuery();
  const { data: brandsResponse, isLoading: isLoadingBrands } = useGetAllBrandsQuery();

  const categories = useMemo(() => {
    const rawCategories = categoriesResponse?.data?.filter((cat) => cat.isActive) || [];
    if (rawCategories.length === 0) return [];

    const sorted = [...rawCategories];
    
    const oxygenIndex = sorted.findIndex(c => c.name.toLowerCase() === "oxygen concentrators");
    const aiIndex = sorted.findIndex(c => c.name.toLowerCase() === "ai-powered devices");

    if (oxygenIndex !== -1 && aiIndex !== -1) {
      const oxygen = sorted[oxygenIndex];
      const ai = sorted[aiIndex];
      const filtered = sorted.filter((_, i) => i !== oxygenIndex && i !== aiIndex);
      
      const result = [oxygen];
      if (filtered.length > 0) {
        result.push(filtered[0]);
        result.push(ai);
        result.push(...filtered.slice(1));
      } else {
        result.push(ai);
      }
      return result;
    }
    
    return sorted;
  }, [categoriesResponse]);

  const brands = brandsResponse?.data?.filter((brand) => brand.isActive) || [];

  // Sort brands so that those belonging to selected category are at the top
  const sortedBrands = useMemo(() => {
    if (!brands.length) return [];
    if (!isCategorySelected) return brands;

    return [...brands].sort((a, b) => {
      const aInCat = brandsFromSelectedCategory.has(a.id);
      const bInCat = brandsFromSelectedCategory.has(b.id);

      if (aInCat && !bInCat) return -1;
      if (!aInCat && bInCat) return 1;
      return 0;
    });
  }, [brands, brandsFromSelectedCategory, isCategorySelected]);

  // Initialize price range and stock filter from URL params
  useEffect(() => {
    if (currentMaxPrice) {
      setPriceRange(Number(currentMaxPrice));
    }
    if (currentInStock === "true") {
      setInStockOnly(true);
    }
  }, [currentMaxPrice, currentInStock]);

  const handleCategoryChange = (catId: string) => {
    const params = new URLSearchParams(searchParams.toString());

    if (catId === currentCategoryId) {
      // Unselecting the current category: Remove category and its brands
      params.delete("categoryId");
      params.delete("brandId"); // Reset brands when category is cleared
    } else {
      // Selecting a NEW category: Replace existing one and auto-check its brands
      params.set("categoryId", catId);

      const brandsToAdd = categoryToBrandsMap[catId];
      if (brandsToAdd) {
        params.set("brandId", Array.from(brandsToAdd).join(","));
      } else {
        params.delete("brandId");
      }
    }

    params.set("page", "1");
    router.push(`/shop/ppe?${params.toString()}`, { scroll: false });
  };

  const toggleBrand = (brandId: string) => {
    const params = new URLSearchParams(searchParams.toString());
    let newBrandIds = [...currentBrandIds];

    if (newBrandIds.includes(brandId)) {
      newBrandIds = newBrandIds.filter((id) => id !== brandId);
    } else {
      newBrandIds.push(brandId);
    }

    if (newBrandIds.length > 0) {
      params.set("brandId", newBrandIds.join(","));
    } else {
      params.delete("brandId");
    }
    params.set("page", "1"); // Reset to first page
    router.push(`/shop/ppe?${params.toString()}`, { scroll: false });
  };

  const handlePriceRangeChange = (value: number) => {
    setPriceRange(value);
    const params = new URLSearchParams(searchParams.toString());
    if (value > 0) {
      params.set("maxPrice", value.toString());
    } else {
      params.delete("maxPrice");
    }
    params.delete("minPrice"); // You can add minPrice logic if needed
    params.set("page", "1");
    router.push(`/shop/ppe?${params.toString()}`, { scroll: false });
  };

  const handleInStockChange = (checked: boolean) => {
    setInStockOnly(checked);
    const params = new URLSearchParams(searchParams.toString());
    if (checked) {
      params.set("inStock", "true");
    } else {
      params.delete("inStock");
    }
    params.set("page", "1");
    router.push(`/shop/ppe?${params.toString()}`, { scroll: false });
  };

  const handleReset = () => {
    setPriceRange(0);
    setInStockOnly(false);
    router.push("/shop/ppe", { scroll: false });
  };

  return (
    <aside
      className={cn(
        "w-full lg:w-64 bg-white border border-gray-200 rounded-lg p-4 sm:p-5 lg:sticky lg:top-6 lg:self-start",
        className
      )}
    >
      <div className="mb-4">
        <h2 className="text-lg font-bold text-gray-900">Filters</h2>
      </div>

      {/* Category Section */}
      <FilterSection title="Category" defaultOpen={true}>
        {isLoadingCategories ? (
          <div className="flex items-center justify-center py-4">
            <Loader2 className="h-4 w-4 animate-spin text-gray-400" />
          </div>
        ) : categories.length === 0 ? (
          <p className="text-sm text-gray-500 py-2">No categories available</p>
        ) : (
          <div className="space-y-1">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => handleCategoryChange(category.id)}
                className={cn(
                  "w-full text-left px-3 py-2 rounded-md text-sm transition-colors",
                  currentCategoryId === category.id
                    ? "bg-blue-100 text-gray-900 font-medium"
                    : "text-gray-700 hover:bg-gray-50"
                )}
              >
                {category.name}
              </button>
            ))}
          </div>
        )}
      </FilterSection>

      {/* Brand Section */}
      <FilterSection title="Brand" defaultOpen={true}>
        {isLoadingBrands ? (
          <div className="flex items-center justify-center py-4">
            <Loader2 className="h-4 w-4 animate-spin text-gray-400" />
          </div>
        ) : brands.length === 0 ? (
          <p className="text-sm text-gray-500 py-2">No brands available</p>
        ) : (
          <div className="max-h-64 overflow-y-auto space-y-2 pr-2">
            {sortedBrands.map((brand) => {
              const belongsToSelectedCategory = brandsFromSelectedCategory.has(brand.id);
              // Use URL state for checking, allowing manual toggle
              const isChecked = currentBrandIds.includes(brand.id);
              // Disable if NOT in selected category AND a category is selected
              const isDisabled = isCategorySelected && !belongsToSelectedCategory;

              return (
                <label
                  key={brand.id}
                  className={cn(
                    "flex items-center cursor-pointer group transition-all duration-200",
                    isDisabled && "opacity-40 cursor-not-allowed grayscale-[0.5]"
                  )}
                >
                  <input
                    type="checkbox"
                    checked={isChecked}
                    onChange={() => !isDisabled && toggleBrand(brand.id)}
                    disabled={isDisabled}
                    className={cn(
                      "w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500 transition-colors",
                      isChecked && "bg-blue-600 border-blue-600 shadow-sm",
                      isDisabled && "bg-gray-100"
                    )}
                  />
                  <span className={cn(
                    "ml-2 text-sm text-gray-700 group-hover:text-gray-900 transition-colors",
                    isChecked && "text-blue-700 font-medium",
                    isDisabled && "group-hover:text-gray-700"
                  )}>
                    {brand.name}
                  </span>
                </label>
              );
            })}
          </div>
        )}
      </FilterSection>

      {/* Price Range Section */}
      <FilterSection title="Price Range" defaultOpen={true}>
        <div className="px-2">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-gray-600">$0</span>
            <span className="text-xs text-gray-600">$1000</span>
          </div>
          <input
            type="range"
            min="0"
            max="1000"
            value={priceRange}
            onChange={(e) => handlePriceRangeChange(Number(e.target.value))}
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
            style={{
              background: `linear-gradient(to right, #3b82f6 0%, #3b82f6 ${(priceRange / 1000) * 100}%, #e5e7eb ${(priceRange / 1000) * 100}%, #e5e7eb 100%)`,
            }}
          />
          <div className="mt-2 text-center">
            <span className="text-sm font-medium text-gray-900">
              ${priceRange}
            </span>
          </div>
        </div>
      </FilterSection>

      {/* In Stock Only */}
      <div className="mb-4">
        <div className="flex items-center justify-between">
          <label className="flex items-center cursor-pointer group flex-1">
            <input
              type="checkbox"
              checked={inStockOnly}
              onChange={(e) => handleInStockChange(e.target.checked)}
              className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
            />
            <span className="ml-2 text-sm text-gray-700 group-hover:text-gray-900">
              In Stock Only
            </span>
          </label>
          {(currentBrandIds.length > 0 || currentCategoryId || priceRange > 0 || inStockOnly) && (
            <button
              onClick={handleReset}
              className="flex items-center gap-1 text-sm text-blue-600 hover:text-blue-700 font-medium transition-colors ml-2"
            >
              <RotateCcw className="h-3 w-3 sm:h-4 sm:w-4" />
              <span>Reset</span>
            </button>
          )}
        </div>
      </div>
    </aside>
  );
}
