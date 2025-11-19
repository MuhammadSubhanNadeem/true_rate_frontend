"use client";

import { useEffect, useState } from "react";
import { Button } from "../../../../components/ui/button";
import FormInput from "../../../../components/ui/form-input";
import { useStore } from "@/hooks/useStore";

export default function ProfileSection({ profile }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    phone: "",
  });
  useEffect(() => {
    setFormData({
      name: profile?.first_name,
      email: profile?.email,
      company: profile?.company || "",
      phone: profile?.phone_number || "",
    });
  }, [profile]);
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleUpdateProfile = () => {
    console.log("Profile updated:", formData);
  };

  return (
    <section className="bg-white border border-gray-200 rounded-lg p-6 sm:p-8">
      <h2 className="text-lg sm:text-xl font-semibold text-black mb-6">
        Profile
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
        <FormInput
          label="Name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          className="w-full border border-gray-300 rounded-md focus:border-transparent focus:ring-2 focus:ring-accent transition-all duration-200 outline-none px-2 py-2 text-black text-start"
        />
        <FormInput
          label="Email"
          name="email"
          type="email"
          value={formData.email}
          onChange={handleChange}
          className="w-full border border-gray-300 rounded-md focus:border-transparent focus:ring-2 focus:ring-accent transition-all duration-200 outline-none px-2 py-2 text-black text-start"
        />
        <FormInput
          label="Company"
          name="company"
          value={formData.company}
          onChange={handleChange}
          className="w-full border border-gray-300 rounded-md focus:border-transparent focus:ring-2 focus:ring-accent transition-all duration-200 outline-none px-2 py-2 text-black text-start"
        />
        <FormInput
          label="Phone"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          className="w-full border border-gray-300 rounded-md focus:border-transparent focus:ring-2 focus:ring-accent transition-all duration-200 outline-none px-2 py-2 text-black text-start"
        />
      </div>

      <div className="flex justify-end">
        <Button
          onClick={handleUpdateProfile}
          className={
            "bg-accent hover:bg-accent/90 cursor-pointer rounded-md py-5 px-8 text-md"
          }
        >
          Update Profile
        </Button>
      </div>
    </section>
  );
}

// "bg-accent hover:bg-accent/90 cursor-pointer rounded-md py-5 px-8 text-md"
