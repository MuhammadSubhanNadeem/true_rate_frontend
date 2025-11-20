"use client";

import { useEffect, useState } from "react";
import { Button } from "../../../../components/ui/button";
import FormInput from "../../../../components/ui/form-input";
import { updateProfile } from "@/api/account";
import { loader } from "@/lib/loader";
import { PhoneInput } from "react-international-phone";
import "react-international-phone/style.css";

export default function ProfileSection({ profile, notifications, onUpdate }) {
  const [formData, setFormData] = useState({
    first_name: "",
    last_name: "",
    email: "",
    company: "",
    phone: "",
  });

  useEffect(() => {
    setFormData({
      first_name: profile?.first_name || "",
      last_name: profile?.last_name || "",
      email: profile?.email || "",
      company: profile?.company || "",
      phone: profile?.phone || "",
    });
  }, [profile]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleUpdateProfile = async () => {
    try {
      loader.show();
      const tokenData = localStorage.getItem("tokens");
      const access_token = tokenData
        ? JSON.parse(tokenData).access_token
        : null;

      if (!access_token) {
        loader.hide();
        console.error("No access token found");
        return;
      }

      const payload = {
        profile: {
          first_name: formData.first_name,
          last_name: formData.last_name,
          company: formData.company,
          phone: formData.phone,
        },
        notifications: {
          report_ready: notifications?.report_ready ?? true,
          upload_due: notifications?.upload_due ?? true,
          monitoring_report: notifications?.monitoring_report ?? true,
          billing_alerts: notifications?.billing_alerts ?? false,
        },
      };

      await updateProfile(access_token, payload);
      loader.hide();
      console.log("Profile updated successfully");

      // Notify parent to refresh data
      if (onUpdate) {
        onUpdate();
      }
    } catch (error) {
      loader.hide();
      console.error("Error updating profile:", error);
    }
  };

  return (
    <section className="bg-white border border-gray-200 rounded-lg p-6 sm:p-8">
      <h2 className="text-lg sm:text-xl font-semibold text-black mb-6">
        Profile
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
        <FormInput
          label="First Name"
          name="first_name"
          value={formData.first_name}
          onChange={handleChange}
          className="w-full border border-gray-300 rounded-md focus:border-transparent focus:ring-2 focus:ring-accent transition-all duration-200 outline-none px-2 py-2 text-black text-start"
        />
        <FormInput
          label="Last Name"
          name="last_name"
          value={formData.last_name}
          onChange={handleChange}
          className="w-full border border-gray-300 rounded-md focus:border-transparent focus:ring-2 focus:ring-accent transition-all duration-200 outline-none px-2 py-2 text-black text-start"
        />
        <FormInput
          label="Email"
          name="email"
          type="email"
          value={formData.email}
          onChange={handleChange}
          disabled
          className="w-full border border-gray-300 rounded-md focus:border-transparent focus:ring-2 focus:ring-accent transition-all duration-200 outline-none px-2 py-2 text-black text-start bg-gray-50"
        />
        <FormInput
          label="Company"
          name="company"
          value={formData.company}
          onChange={handleChange}
          className="w-full border border-gray-300 rounded-md focus:border-transparent focus:ring-2 focus:ring-accent transition-all duration-200 outline-none px-2 py-2 text-black text-start"
        />
        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium text-gray-700">Phone</label>
          <PhoneInput
            value={formData.phone}
            onChange={(phone) =>
              setFormData((prev) => ({ ...prev, phone: phone }))
            }
            inputProps={{
              name: "phone",
            }}
            className="w-full"
            inputClassName="!w-full !h-[42px] !bg-white !text-black !border !border-gray-300 focus:!border-transparent focus:!ring-2 focus:!ring-accent !transition-all !duration-200 !outline-none !rounded-none !rounded-r-md !pl-[15px]"
            countrySelectorStyleProps={{
              buttonClassName:
                "!bg-white !h-full !rounded-none !rounded-l-md !px-3 !border !border-gray-300",
              dropdownClassName: "!rounded-md !border !border-gray-300",
            }}
          />
        </div>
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
