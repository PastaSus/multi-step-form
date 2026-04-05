"use client";

import React from "react";
import { useFormState } from "@/hooks/useFormState";

const PersonalInfo = ({ formData, setFormData, errors }) => {
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      personalInfo: { ...prev.personalInfo, [name]: value },
    }));
  };

  return (
    <form className="shadow-md">
      <fieldset aria-describedby="form-instructions">
        <legend className="text-2xl font-bold">Personal info</legend>
        <p id="form-instructions">
          Please provide your name, email, and phone number.
        </p>
        <div className="flex flex-col gap-4">
          <div className="flex flex-col">
            <label htmlFor="name" className="font-medium text-blue-600">
              Name
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              placeholder="e.g Stephen King"
              className={`rounded-lg border px-4 py-2 placeholder:text-gray-500 focus:border-blue-500 focus:outline-none ${
                errors.name
                  ? "border-red-500"
                  : "border-gray-300 focus:border-blue-500"
              }`}
            />
            {errors.name && (
              <p className="mt-1 text-sm text-red-500">{errors.name}</p>
            )}
          </div>
          <div className="flex flex-col">
            <label htmlFor="email" className="font-medium text-blue-600">
              Email Address
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              placeholder="e.g stephenking@lorem.com"
              className={`rounded-lg border px-4 py-2 placeholder:text-gray-500 focus:border-blue-500 focus:outline-none ${
                errors.email
                  ? "border-red-500"
                  : "border-gray-300 focus:border-blue-500"
              }`}
            />
            {errors.email && (
              <p className="mt-1 text-sm text-red-500">{errors.email}</p>
            )}
          </div>
          <div className="flex flex-col">
            <label htmlFor="phone" className="font-medium text-blue-600">
              Phone Number
            </label>
            <input
              type="tel"
              id="phone"
              name="phone"
              value={formData.phone}
              onChange={handleInputChange}
              placeholder="e.g +1 234 567 890"
              className={`rounded-lg border px-4 py-2 placeholder:text-gray-500 focus:border-blue-500 focus:outline-none ${
                errors.phone
                  ? "border-red-500"
                  : "border-gray-300 focus:border-blue-500"
              }`}
            />
            {errors.phone && (
              <p className="mt-1 text-sm text-red-500">{errors.phone}</p>
            )}
          </div>
        </div>
      </fieldset>
    </form>
  );
};

export default PersonalInfo;
