
import { UserCog } from 'lucide-react';

const AdminWelcome = ({ adminName = "Admin" }) => {
  return (
    <div className="bg-gradient-to-r from-[#85D375] via-blue-400 to-[#99dad1] text-white rounded-2xl shadow-xl p-6 md:p-10 mb-10">
      <div className="flex items-center space-x-4">
        <div className="bg-white rounded-full p-3 shadow-lg">
          <UserCog className="text-indigo-600 w-8 h-8" />
        </div>
        <div>
          <h1 className="text-2xl md:text-3xl font-bold">Welcome back, {adminName}!</h1>
          <p className="text-sm md:text-base mt-1">
            You’re logged in as an administrator. Manage your store, users, and more with full access.
          </p>
        </div>
      </div>
    </div>
  );
};

export default AdminWelcome;
