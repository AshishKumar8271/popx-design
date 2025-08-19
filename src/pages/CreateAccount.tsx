import { useState } from "react";
import MobileFrame from "../components/MobileFrame";
import CustomFloatLabel from "../components/CustomFloatLabel";
import { useNavigate } from "react-router-dom";

export default function CreateAccount() {
    const navigate = useNavigate();
  const [isAgency, setIsAgency] = useState(true);

  return (
    <MobileFrame>
      <div className="max-w-48 mb-8">
        <h1 className="text-2xl font-bold text-gray-900">
          Create your PopX account
        </h1>
      </div>

      <form className="space-y-6 h-full flex flex-col justify-between">
        <div className="space-y-6">
          <CustomFloatLabel
            label="Full Name"
            id="fullName"
            name="fullName"
            type="text"
            placeholder="Marry Doe"
            required={true}
            showAsterisk={true}
          />

          <CustomFloatLabel
            label="Phone number"
            id="phone"
            name="phone"
            type="tel"
            placeholder="Marry Doe"
            required={true}
            showAsterisk={true}
          />

          <CustomFloatLabel
            label="Email address"
            id="email"
            name="email"
            type="email"
            placeholder="Marry Doe"
            required={true}
            showAsterisk={true}
          />

          <CustomFloatLabel
            label="Password"
            id="password"
            name="password"
            type="password"
            placeholder="Marry Doe"
            required={true}
            showAsterisk={true}
          />

          <CustomFloatLabel
            label="Company name"
            id="company"
            name="company"
            type="text"
            placeholder="Marry Doe"
            required={false}
            showAsterisk={false}
          />

          <div className="space-y-3">
            <p className="text-sm font-medium text-gray-900">
              Are you an Agency?<span className="text-red-500 ml-1">*</span>
            </p>
            <div className="flex space-x-4">
              <label className="flex items-center space-x-2 cursor-pointer">
                <input
                  type="radio"
                  name="isAgency"
                  value="yes"
                  checked={isAgency}
                  onChange={() => setIsAgency(true)}
                  className="w-4 h-4 text-violet-600 bg-white border-gray-300 accent-violet-600"
                />
                <span className="text-sm text-gray-700">Yes</span>
              </label>
              <label className="flex items-center space-x-2 cursor-pointer">
                <input
                  type="radio"
                  name="isAgency"
                  value="no"
                  checked={!isAgency}
                  onChange={() => setIsAgency(false)}
                  className="w-4 h-4 text-violet-600 bg-white border-gray-300 accent-violet-600"
                />
                <span className="text-sm text-gray-700">No</span>
              </label>
            </div>
          </div>
        </div>

        <button
        //   type="submit" // commented this line to redirect without form submission
            type="button"
            onClick={() => navigate("/account-settings")}
          className="w-full mt-auto rounded-md bg-violet-600 px-4 py-3 text-white font-medium hover:bg-violet-700 active:bg-violet-800 transition-colors self-baseline"
        >
          Create Account
        </button>
      </form>
    </MobileFrame>
  );
}
