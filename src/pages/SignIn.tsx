import MobileFrame from "../components/MobileFrame";
import CustomFloatLabel from "@/components/CustomFloatLabel";
import { useNavigate } from "react-router-dom";

export default function SignIn() {
  const navigate = useNavigate();
  return (
    <MobileFrame>
      <div className="max-w-48">
        <h1 className="text-2xl font-bold text-gray-900">
          Signin to your PopX account
        </h1>
        <p className="mt-2 text-sm font-medium text-gray-400 leading-6">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit.
        </p>
      </div>

      <form className="mt-8 space-y-6">
        <CustomFloatLabel
          label="Email Address"
          id="email"
          name="email"
          type="email"
          placeholder="Enter your Email"
          required={true}
        />

        <CustomFloatLabel
          label="Password"
          id="password"
          name="password"
          type="password"
          placeholder="Enter Password"
          required={true}
        />

        <button
          // type="submit" // commented out to prevent form submission
          type="button"
          onClick={() => navigate("/account-settings")}
          className="w-full rounded-md bg-gray-300 px-4 py-3 text-white font-medium hover:bg-gray-400 active:bg-gray-500 transition-colors"
        >
          Login
        </button>
      </form>
    </MobileFrame>
  );
}
