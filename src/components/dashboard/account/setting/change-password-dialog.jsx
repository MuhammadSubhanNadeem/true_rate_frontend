"use client";

import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogFooter,
  DialogTitle,
  DialogDescription,
  DialogClose,
} from "@/components/ui/dialog";
import FormInput from "@/components/ui/form-input";
import { Button } from "@/components/ui/button";
import { changePassword } from "@/api/account";
import toast from "react-hot-toast";
import { loader } from "@/lib/loader";

export default function ChangePasswordDialog({ open, onOpenChange }) {
  const [form, setForm] = useState({ current_password: "", new_password: "" });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((p) => ({ ...p, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: null }));
  };

  const handleSubmit = async () => {
    loader.show();
    setIsSubmitting(true);
    setErrors({});
    try {
      const tokens = JSON.parse(localStorage.getItem("tokens") || "{}");
      const access_token = tokens?.access_token;
      if (!access_token) {
        toast.error("Not authenticated");
        setIsSubmitting(false);
        loader.hide();
        return;
      }
      const res = await changePassword(
        access_token,
        form.current_password,
        form.new_password
      );
      // success may return { status: 204 } or some other object
      if (res && res.status === 204) {
        toast.success("Password changed Successfully");
        onOpenChange(false);
        setForm({ current_password: "", new_password: "" });
      } else if (res && res.detail) {
        // handle structured validation errors (array) or string details
        if (Array.isArray(res.detail)) {
          const first = res.detail[0];
          if (first && first.msg) {
            setErrors({ [first.loc?.[1] || "current_password"]: first.msg });
            toast.error(first.msg);
          } else {
            toast.error("Validation error");
          }
        } else if (typeof res.detail === "string") {
          toast.error(res.detail);
        } else {
          toast.error("Failed to change password");
        }
      } else {
        // fallback: if API returned empty body but no SyntaxError we may get undefined
        toast.success("Password changed Successfully");
        onOpenChange(false);
        setForm({ current_password: "", new_password: "" });
      }
      loader.hide();
    } catch (err) {
      loader.hide();
      console.error("changePassword error:", err);
      // if the API returned structured error, api/account.changePassword should return it; otherwise show generic
      toast.error(err?.message || "Error changing password");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="[&>button.absolute.right-4.top-4]:hidden">
        <DialogHeader>
          <DialogTitle className="text-black">Change Password</DialogTitle>
          <DialogDescription className="text-gray-700">
            Update your account password. Your current password must be entered
            to confirm the change.
          </DialogDescription>
        </DialogHeader>

        <div className="mt-4 space-y-4">
          <FormInput
            label="Current Password"
            name="current_password"
            type="password"
            value={form.current_password}
            onChange={handleChange}
          />
          {errors.current_password && (
            <p className="text-sm text-red-600">{errors.current_password}</p>
          )}

          <FormInput
            label="New Password"
            name="new_password"
            type="password"
            value={form.new_password}
            onChange={handleChange}
          />
          {errors.new_password && (
            <p className="text-sm text-red-600">{errors.new_password}</p>
          )}
        </div>

        <DialogFooter>
          <DialogClose asChild>
            <Button
              variant="outline"
              className="text-gray-700 rounded-md border border-gray-300 cursor-pointer px-7 py-4 hover:bg-gray-200"
            >
              Cancel
            </Button>
          </DialogClose>
          <Button
            onClick={handleSubmit}
            className="bg-accent hover:bg-accent/90 cursor-pointer rounded-md py-4 px-8 text-md"
            disabled={isSubmitting}
          >
            {isSubmitting ? "Saving..." : "Change Password"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
