"use client";

import React, { useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Eye, Trash2, Loader2 } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  useGetUsersQuery,
  useGetUserByIdQuery,
  useDeleteUserMutation,
  useUpdateUserRoleMutation,
} from "@/redux/api/user/userApi";
import { toast } from "sonner";
import { getErrorMessage } from "@/hooks/getErrorMessage";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

// Helper function to map API role to display role
const mapRoleToDisplay = (role: string): string => {
  switch (role) {
    case "USER":
      return "User";
    case "ADMIN":
      return "Admin";
    case "SUPERADMIN":
    case "SUPER_ADMIN":
      return "Super Admin";
    default:
      return role;
  }
};

// Helper function to map display role to API role
const mapDisplayToRole = (
  displayRole: string,
): "USER" | "ADMIN" | "SUPERADMIN" => {
  switch (displayRole) {
    case "User":
      return "USER";
    case "Admin":
      return "ADMIN";
    case "Super Admin":
      return "SUPERADMIN";
    default:
      return "USER";
  }
};

const UserManagementPage = () => {
  const [isPermissionModalOpen, setIsPermissionModalOpen] = useState(false);
  const [selectedUserId, setSelectedUserId] = useState<string | null>(null);
  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false);
  const [userToDelete, setUserToDelete] = useState<string | null>(null);

  // Fetch users
  const {
    data: usersResponse,
    isLoading,
    isError,
    error,
    refetch,
  } = useGetUsersQuery({ page: 1, limit: 10 });

  // Fetch selected user details
  const { data: selectedUserData } = useGetUserByIdQuery(selectedUserId || "", {
    skip: !selectedUserId,
  });
  // console.log("selected user data", selectedUserId);

  // Delete user mutation
  const [deleteUser, { isLoading: isDeleting }] = useDeleteUserMutation();

  // Update user role mutation
  const [updateUserRole, { isLoading: isUpdatingRole }] =
    useUpdateUserRoleMutation();

  const users = usersResponse?.data?.data || [];
  // console.log("all user list", users);

  const handleRoleChange = async (userId: string, newRole: string) => {
    try {
      const apiRole = mapDisplayToRole(newRole);
      await updateUserRole({ userId, role: apiRole }).unwrap();
      toast.success("User role updated successfully");
    } catch (error) {
      const errorMessage = getErrorMessage(error);
      toast.error(errorMessage || "Failed to update user role");
      console.error("Error updating user role:", error);
    }
  };

  const handleViewUser = (userId: string) => {
    setSelectedUserId(userId);
    setIsPermissionModalOpen(true);
  };

  const handleDeleteClick = (userId: string) => {
    setUserToDelete(userId);
    setDeleteConfirmOpen(true);
  };

  const handleConfirmDelete = async () => {
    if (userToDelete) {
      try {
        await deleteUser(userToDelete).unwrap();
        setDeleteConfirmOpen(false);
        setUserToDelete(null);
        refetch();
      } catch (error) {
        console.error("Error deleting user:", error);
      }
    }
  };

  const handleCancelDelete = () => {
    setDeleteConfirmOpen(false);
    setUserToDelete(null);
  };

  // Determine which user data to show in the modal
  const selectedUserFromList = users.find((u) => u.id === selectedUserId);
  const selectedUser = selectedUserData?.data || selectedUserFromList;

  if (isLoading) {
    return (
      <div className="w-full flex items-center justify-center py-12">
        <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
      </div>
    );
  }

  if (isError) {
    const errorMessage =
      error && "message" in error ? String(error.message) : "Unknown error";
    return (
      <div className="w-full flex items-center justify-center py-12">
        <div className="text-red-600">Error loading users: {errorMessage}</div>
      </div>
    );
  }

  return (
    <div className="w-full">
      <div className="rounded-lg border border-gray-200 bg-white overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="bg-gray-100 hover:bg-gray-100 border-b border-gray-200">
              <TableHead className="font-semibold text-gray-700 py-3 px-4">
                USER NAME
              </TableHead>
              <TableHead className="font-semibold text-gray-700 py-3 px-4">
                E-MAIL
              </TableHead>
              <TableHead className="font-semibold text-gray-700 py-3 px-4">
                USER ROLE
              </TableHead>
              <TableHead className="font-semibold text-gray-700 py-3 px-4">
                ACTIONS
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {users.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={4}
                  className="text-center py-8 text-gray-500"
                >
                  No users found
                </TableCell>
              </TableRow>
            ) : (
              users.map((user) => (
                <TableRow
                  key={user.id}
                  className="border-b border-gray-200 bg-white hover:bg-gray-50"
                >
                  <TableCell className="font-medium text-gray-900 py-3 px-4">
                    <div className="flex items-center gap-3">
                      <Avatar className="h-8 w-8">
                        <AvatarImage
                          src={user.profilePicture || ""}
                          alt={user.name}
                          className="object-cover"
                        />
                        <AvatarFallback className="bg-[#314B79] text-white text-[10px]">
                          {user.name.charAt(0).toUpperCase()}
                        </AvatarFallback>
                      </Avatar>
                      <span>{user.name}</span>
                    </div>
                  </TableCell>
                  <TableCell className="text-gray-700 py-3 px-4">
                    {user.email}
                  </TableCell>
                  <TableCell className="py-3 px-4">
                    <Select
                      value={mapRoleToDisplay(user.role)}
                      onValueChange={(value) =>
                        handleRoleChange(user.id, value)
                      }
                      disabled={isUpdatingRole}
                    >
                      <SelectTrigger className="w-[140px] h-8 text-sm border-0 outline-none focus:ring-0 focus:ring-offset-0 shadow-none">
                        <SelectValue placeholder="Select role" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="User">User</SelectItem>
                        <SelectItem value="Admin">Admin</SelectItem>
                        {/* <SelectItem value="Super Admin">Super Admin</SelectItem> */}
                      </SelectContent>
                    </Select>
                  </TableCell>
                  <TableCell className="py-3 px-4">
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => handleViewUser(user.id)}
                        className="text-blue-600 hover:text-blue-800 transition-colors cursor-pointer"
                        aria-label="View user"
                      >
                        {/* <Eye className="h-5 w-5" /> */}
                      </button>
                      <button
                        onClick={() => handleDeleteClick(user.id)}
                        className="text-red-600 hover:text-red-800 transition-colors cursor-pointer"
                        aria-label="Delete user"
                        disabled={isDeleting}
                      >
                        <Trash2 className="h-5 w-5" />
                      </button>
                    </div>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      {/* User Details Modal */}
      <Dialog
        open={isPermissionModalOpen}
        onOpenChange={(open) => {
          setIsPermissionModalOpen(open);
          if (!open) setSelectedUserId(null); // Clean up state when closing
        }}
      >
        <DialogContent className="sm:max-w-[500px] bg-white border-0 shadow-xl">
          <DialogHeader className="space-y-3 pb-4 border-b">
            <DialogTitle className="text-2xl font-bold text-gray-900 flex items-center gap-2">
              <div className="h-8 w-1 bg-[#314B79] rounded-full" />
              User Details
            </DialogTitle>
            <DialogDescription className="text-sm text-gray-600">
              View user information and account details
            </DialogDescription>
          </DialogHeader>

          {selectedUserId && !selectedUser && (
            <div className="py-12 flex flex-col items-center justify-center space-y-4">
              <Loader2 className="h-10 w-10 animate-spin text-[#314B79]" />
              <p className="text-sm text-gray-500 font-medium">
                Loading user details...
              </p>
            </div>
          )}

          {selectedUser && (
            <div className="py-6 space-y-6">
              {/* User Avatar & Name Section */}
              <div className="flex items-center gap-4 pb-4 border-b">
                <Avatar className="h-20 w-20 ring-4 ring-[#314B79]/10 ring-offset-2">
                  <AvatarImage
                    src={selectedUser.profilePicture || ""}
                    alt={selectedUser.name}
                    className="object-cover"
                  />
                  <AvatarFallback className="bg-gradient-to-br from-[#314B79] to-[#4A6FA5] text-white font-semibold text-2xl">
                    {selectedUser.name?.charAt(0).toUpperCase() || "U"}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <h3 className="text-xl font-bold text-gray-900">
                    {selectedUser.name}
                  </h3>
                  <p className="text-sm text-gray-500 font-medium">
                    {selectedUser.email}
                  </p>
                </div>
              </div>

              {/* User Information Grid */}
              <div className="space-y-4">
                <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest">
                  Account Details
                </h4>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Email */}
                  <div className="p-3 rounded-xl bg-gray-50 border border-gray-100">
                    <p className="text-xs font-medium text-gray-500 mb-1">
                      Email Address
                    </p>
                    <p className="text-sm font-semibold text-gray-900 break-all">
                      {selectedUser.email}
                    </p>
                  </div>

                  {/* Role */}
                  <div className="p-3 rounded-xl bg-gray-50 border border-gray-100">
                    <p className="text-xs font-medium text-gray-500 mb-1">
                      User Role
                    </p>
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold bg-[#314B79]/10 text-[#314B79]">
                      {mapRoleToDisplay(selectedUser.role)}
                    </span>
                  </div>

                  {/* Phone */}
                  <div className="p-3 rounded-xl bg-gray-50 border border-gray-100">
                    <p className="text-xs font-medium text-gray-500 mb-1">
                      Phone Number
                    </p>
                    <p className="text-sm font-semibold text-gray-900">
                      {selectedUser.phone || "Not provided"}
                    </p>
                  </div>

                  {/* Joined Date */}
                  <div className="p-3 rounded-xl bg-gray-50 border border-gray-100">
                    <p className="text-xs font-medium text-gray-500 mb-1">
                      Member Since
                    </p>
                    <p className="text-sm font-semibold text-gray-900">
                      {new Date(selectedUser.createdAt).toLocaleDateString(
                        "en-US",
                        {
                          year: "numeric",
                          month: "long",
                          day: "numeric",
                        },
                      )}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Modal */}
      <Dialog open={deleteConfirmOpen} onOpenChange={setDeleteConfirmOpen}>
        <DialogContent className="sm:max-w-[400px] bg-white">
          <DialogHeader>
            <DialogTitle className="text-xl font-semibold text-gray-900">
              Delete User
            </DialogTitle>
          </DialogHeader>
          <DialogDescription className="text-gray-600">
            Are you sure you want to delete this user? This action cannot be
            undone.
          </DialogDescription>
          <DialogFooter className="flex-row justify-end gap-3 mt-6">
            <Button
              variant="outline"
              onClick={handleCancelDelete}
              className="bg-white text-gray-700 border-gray-300 hover:bg-gray-50 px-6 cursor-pointer"
              disabled={isDeleting}
            >
              Cancel
            </Button>
            <Button
              onClick={handleConfirmDelete}
              className="bg-red-600 text-white hover:bg-red-700 px-6 cursor-pointer"
              disabled={isDeleting}
            >
              {isDeleting ? (
                <>
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  Deleting...
                </>
              ) : (
                "Delete"
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default UserManagementPage;
