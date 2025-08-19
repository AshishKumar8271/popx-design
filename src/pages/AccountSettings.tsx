import MobileFrame from "../components/MobileFrame";

export default function AccountSettings() {
  return (
    <MobileFrame className="px-0">
      <div className="mb-8 bg-white -mt-6 rounded-t-md px-6 py-4">
        <h1 className="text-xl font-medium text-gray-600">Account Settings</h1>
      </div>

      <div className="space-y-6 px-6">
        <div className="flex items-center space-x-4">
          <div className="relative">
            <img
              src="/placeholder-profile.jpg"
              alt="Profile"
              className="w-20 h-20 rounded-full object-cover"
            />
            <div className="absolute bottom-0 right-0 bg-violet-600 rounded-full p-1.5">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="currentColor"
                className="w-4 h-4 text-white"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6.827 6.175A2.31 2.31 0 015.186 7.23c-.38.054-.757.112-1.134.175C2.999 7.58 2.25 8.507 2.25 9.574V18a2.25 2.25 0 002.25 2.25h15A2.25 2.25 0 0021.75 18V9.574c0-1.067-.75-1.994-1.802-2.169a47.865 47.865 0 00-1.134-.175 2.31 2.31 0 01-1.64-1.055l-.822-1.316a2.192 2.192 0 00-1.736-1.039 48.774 48.774 0 00-5.232 0 2.192 2.192 0 00-1.736 1.039l-.821 1.316z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M16.5 12.75a4.5 4.5 0 11-9 0 4.5 4.5 0 019 0zM18.75 10.5h.008v.008h-.008V10.5z"
                />
              </svg>
            </div>
          </div>
          <div>
            <h2 className="text-lg font-semibold text-gray-900">Marry Doe</h2>
            <p className="text-gray-600">Marry@gmail.com</p>
          </div>
        </div>

        <div className="space-y-1">
          <p className="text-sm font-medium text-gray-600 leading-6">
            Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam Erat, Sed Diam
          </p>
        </div>
      </div>
      <div className="h-full border-t-[3px] border-b-[3px] border-dotted mt-4">
        </div>
    </MobileFrame>
  );
}
