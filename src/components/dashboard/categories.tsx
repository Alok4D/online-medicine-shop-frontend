'use client';

import { useState } from 'react';
import {
  useGetAllCategoriesQuery,
  useCreateCategoryMutation,
  useUpdateCategoryMutation,
  useDeleteCategoryMutation,
  useToggleCategoryVisibilityMutation,
} from '@/redux/api/categories/categoriesApi';
import {
  useGetAllBrandsQuery,
  useCreateBrandMutation,
  useUpdateBrandMutation,
  useDeleteBrandMutation,
  Brand,
} from '@/redux/api/brand/brandsApi';
import type { Category } from '@/redux/api/categories/categoriesApi';
import { toast } from 'sonner';
import { getErrorMessage } from '@/hooks/getErrorMessage';

export default function CategoriesBrandsPage() {
  // Fetch Categories and Brands
  const { data: categoriesData, isLoading: categoriesLoading } = useGetAllCategoriesQuery();
  const { data: brandsData, isLoading: brandsLoading } = useGetAllBrandsQuery();

  // Category Mutations
  const [createCategory, { isLoading: creatingCategory }] = useCreateCategoryMutation();
  const [updateCategory, { isLoading: updatingCategory }] = useUpdateCategoryMutation();
  const [deleteCategory, { isLoading: deletingCategory }] = useDeleteCategoryMutation();
  const [toggleCategoryVisibility] = useToggleCategoryVisibilityMutation();

  // Brand Mutations
  const [createBrand, { isLoading: creatingBrand }] = useCreateBrandMutation();
  const [updateBrand, { isLoading: updatingBrand }] = useUpdateBrandMutation();
  const [deleteBrand, { isLoading: deletingBrand }] = useDeleteBrandMutation();

  const [isCategoryModalOpen, setIsCategoryModalOpen] = useState(false);
  const [isBrandModalOpen, setIsBrandModalOpen] = useState(false);
  const [error, setError] = useState("");
  const [newItemName, setNewItemName] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [visibleCategoriesCount, setVisibleCategoriesCount] = useState(16);
  const [visibleBrandsCount, setVisibleBrandsCount] = useState(16);

  // Parse response - data is directly in the response object
  const categories = categoriesData?.data || [];
  const brands = brandsData?.data || [];

  // Category Handlers
  const handleAddCategory = () => {
    setEditingId(null);
    setNewItemName('');
    setIsCategoryModalOpen(true);
  };

  const handleSaveCategory = async () => {
    if (!newItemName.trim()) {
      toast.error('Please enter a category name');
      return;
    }

    try {
      if (editingId) {
        const result = await updateCategory({
          id: editingId,
          data: { name: newItemName },
        }).unwrap();

        if (result.success) {
          toast.success(result.message || 'Category updated successfully');
        }
      } else {
        const result = await createCategory({ name: newItemName }).unwrap();

        if (result.success) {
          toast.success(result.message || 'Category created successfully');
        }
      }
      setIsCategoryModalOpen(false);
      setNewItemName('');
    } catch (err: unknown) {
      console.error("❌ Analysis Error:", err);
      const msg = getErrorMessage(err);
      setError(msg);
      toast.error(msg);
    }
  };

  const handleEditCategory = (category: Category) => {
    setEditingId(category.id);
    setNewItemName(category.name);
    setIsCategoryModalOpen(true);
  };

  const handleDeleteCategory = async (id: string) => {
    if (!confirm('Are you sure you want to delete this category?')) return;

    try {
      const result = await deleteCategory(id).unwrap();
      if (result.success) {
        toast.success(result.message || 'Category deleted successfully');
      }
    } catch (err: unknown) {
      console.error("❌ Analysis Error:", err);
      const msg = getErrorMessage(err);
      setError(msg);
      toast.error(msg);
    }
  };


  // Brand Handlers
  const handleAddBrand = () => {
    setEditingId(null);
    setNewItemName('');
    setIsBrandModalOpen(true);
  };

  const handleSaveBrand = async () => {
    if (!newItemName.trim()) {
      toast.error('Please enter a brand name');
      return;
    }

    try {
      if (editingId) {
        const result = await updateBrand({
          id: editingId,
          data: { name: newItemName },
        }).unwrap();

        if (result.success) {
          toast.success(result.message || 'Brand updated successfully');
        }
      } else {
        const result = await createBrand({ name: newItemName }).unwrap();

        if (result.success) {
          toast.success(result.message || 'Brand created successfully');
        }
      }
      setIsBrandModalOpen(false);
      setNewItemName('');
    } catch (err: unknown) {
      console.error("❌ Analysis Error:", err);
      const msg = getErrorMessage(err);
      setError(msg);
      toast.error(msg);
    }
  };

  const handleEditBrand = (brand: Brand) => {
    setEditingId(brand.id);
    setNewItemName(brand.name);
    setIsBrandModalOpen(true);
  };

  const handleDeleteBrand = async (id: string) => {
    if (!confirm('Are you sure you want to delete this brand?')) return;

    try {
      const result = await deleteBrand(id).unwrap();
      if (result.success) {
        toast.success(result.message || 'Brand deleted successfully');
      }
    } catch (err: unknown) {
      console.error("❌ Analysis Error:", err);
      const msg = getErrorMessage(err);
      setError(msg);
      toast.error(msg);
    }
  };

  if (categoriesLoading || brandsLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-[1357px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Categories Section */}
          <div className="bg-white rounded-lg shadow-sm">
            <div className="p-6 border-b flex items-center justify-between">
              <h2 className="text-xl font-semibold">Categories</h2>
              <button
                onClick={handleAddCategory}
                className="bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center gap-2"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
                </svg>
                Add Category
              </button>
            </div>

            <div className="p-6">
              {categories.length === 0 ? (
                <div className="p-8 text-center text-gray-500 border-2 border-dashed border-gray-100 rounded-xl">
                  No categories found. Add your first category!
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {categories.slice(0, visibleCategoriesCount).map((category) => (
                    <div
                      key={category.id}
                      className="group bg-gray-50/50 p-4 rounded-xl border border-gray-100 hover:border-blue-200 hover:bg-white hover:shadow-md transition-all duration-200"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex-1 min-w-0">
                          <h3 className="font-semibold text-gray-900 truncate" title={category.name}>
                            {category.name}
                          </h3>
                        </div>
                        <div className="flex items-center gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
                          <button
                            onClick={() => handleEditCategory(category)}
                            className="p-1.5 text-blue-500 hover:bg-blue-50 rounded-lg transition-colors"
                            title="Edit"
                          >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                            </svg>
                          </button>
                          <button
                            onClick={() => handleDeleteCategory(category.id)}
                            className="p-1.5 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                            title="Delete"
                            disabled={deletingCategory}
                          >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                            </svg>
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {categories.length > visibleCategoriesCount && (
                <div className="mt-8 flex justify-center">
                  <button
                    onClick={() => setVisibleCategoriesCount(prev => prev + 16)}
                    className="text-blue-600 font-semibold hover:text-blue-800 transition-colors flex items-center gap-2 group"
                  >
                    View All Categories
                    <svg className="w-4 h-4 transform group-hover:translate-y-0.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Brands Section */}
          <div className="bg-white rounded-lg shadow-sm">
            <div className="p-6 border-b flex items-center justify-between">
              <h2 className="text-xl font-semibold">Brands</h2>
              <button
                onClick={handleAddBrand}
                className="bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center gap-2"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
                </svg>
                Add Brand
              </button>
            </div>

            <div className="p-6">
              {brands.length === 0 ? (
                <div className="p-8 text-center text-gray-500 border-2 border-dashed border-gray-100 rounded-xl">
                  No brands found. Add your first brand!
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {brands.slice(0, visibleBrandsCount).map((brand) => (
                    <div
                      key={brand.id}
                      className="group bg-gray-50/50 p-4 rounded-xl border border-gray-100 hover:border-blue-200 hover:bg-white hover:shadow-md transition-all duration-200"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex-1 min-w-0">
                          <h3 className="font-semibold text-gray-900 truncate" title={brand.name}>
                            {brand.name}
                          </h3>
                        </div>
                        <div className="flex items-center gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
                          <button
                            onClick={() => handleEditBrand(brand)}
                            className="p-1.5 text-blue-500 hover:bg-blue-50 rounded-lg transition-colors"
                            title="Edit"
                          >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                            </svg>
                          </button>
                          <button
                            onClick={() => handleDeleteBrand(brand.id)}
                            className="p-1.5 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                            title="Delete"
                            disabled={deletingBrand}
                          >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                            </svg>
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {brands.length > visibleBrandsCount && (
                <div className="mt-8 flex justify-center">
                  <button
                    onClick={() => setVisibleBrandsCount(prev => prev + 16)}
                    className="text-blue-600 font-semibold hover:text-blue-800 transition-colors flex items-center gap-2 group"
                  >
                    View All Brands
                    <svg className="w-4 h-4 transform group-hover:translate-y-0.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Add/Edit Category Modal */}
      {isCategoryModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-md p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold">
                {editingId ? 'Edit Category' : 'Add New Category'}
              </h3>
              <button
                onClick={() => setIsCategoryModalOpen(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="mb-6">
              <label className="block text-sm text-gray-600 mb-2">Category Name</label>
              <input
                type="text"
                value={newItemName}
                onChange={(e) => setNewItemName(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="e.g., Wound Care"
              />
            </div>

            <div className="flex gap-3">
              <button
                onClick={handleSaveCategory}
                disabled={creatingCategory || updatingCategory}
                className="flex-1 bg-blue-600 text-white py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {creatingCategory || updatingCategory ? 'Saving...' : editingId ? 'Update Category' : 'Add Category'}
              </button>
              <button
                onClick={() => setIsCategoryModalOpen(false)}
                className="flex-1 bg-white text-gray-700 py-2 rounded-lg font-medium border border-gray-300 hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add/Edit Brand Modal */}
      {isBrandModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-md p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold">
                {editingId ? 'Edit Brand' : 'Add New Brand'}
              </h3>
              <button
                onClick={() => setIsBrandModalOpen(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="mb-6">
              <label className="block text-sm text-gray-600 mb-2">Brand Name</label>
              <input
                type="text"
                value={newItemName}
                onChange={(e) => setNewItemName(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="e.g., Cardinal Health"
              />
            </div>

            <div className="flex gap-3">
              <button
                onClick={handleSaveBrand}
                disabled={creatingBrand || updatingBrand}
                className="flex-1 bg-blue-600 text-white py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {creatingBrand || updatingBrand ? 'Saving...' : editingId ? 'Update Brand' : 'Add Brand'}
              </button>
              <button
                onClick={() => setIsBrandModalOpen(false)}
                className="flex-1 bg-white text-gray-700 py-2 rounded-lg font-medium border border-gray-300 hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}