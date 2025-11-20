"use client";

export default function FormInput({ label, name, type = "text", value = "", onChange, ...props }) {
  return (
    <div className="flex flex-col">
      <label htmlFor={name} className="text-sm text-gray-700 mb-2 font-medium">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        value={value ?? ""}  
        onChange={onChange}
        className="border border-gray-300 rounded-lg px-3 py-2 text-sm text-black placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
        {...props}
      />
    </div>
  );
}
