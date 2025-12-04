"use client";

import { useState, useContext } from "react";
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
import { STORE } from "@/store/mainStore";

export default function ChangePasswordDialog({ open, onOpenChange }) {
  const { apiCall } = useContext(STORE);
  const [form, setForm] = useState({ current_password: "", new_password: "" });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((p) => ({ ...p, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: null }));
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    setErrors({});
    try {
      const res = await apiCall.account.changePassword(
        form.current_password,
        form.new_password
      );

      if (res) {
        onOpenChange(false);
        setForm({ current_password: "", new_password: "" });
      }
    } catch (err) {
      console.error("changePassword error:", err);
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
