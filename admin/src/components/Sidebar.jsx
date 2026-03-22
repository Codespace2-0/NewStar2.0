import { NavLink } from "react-router-dom";
import { assets } from "../assets/assets";

const Sidebar = ({ role }) => {
  const brandBlue = "#003366";
  const brandCream = "#F2EDE4";

  // Reusable styles for the NavLinks
  const linkClasses = ({ isActive }) =>
    `flex items-center gap-3 px-4 py-3 transition-all duration-300 border-r-0 ${
      isActive
        ? "bg-[#003366] text-white shadow-md translate-x-2"
        : "text-gray-900 hover:bg-[#E5E0D8] border-transparent"
    }`;

  return (
    <div
      className="w-[18%] min-h-screen border-r border-gray-200 sticky top-0"
      style={{ backgroundColor: brandCream }}
    >
      <div className="flex flex-col gap-2 pt-10 pl-4 md:pl-8">
        <p className="text-[10px] font-bold tracking-[0.3em] text-gray-500 uppercase mb-4 pl-4">
          Inventory
        </p>

        <NavLink className={linkClasses} to="/add">
          <img
            className="w-4 h-4 brightness-0 invert-[0.1] group-active:invert"
            src={assets.add_icon}
            alt=""
          />
          <p className="hidden md:block text-xs font-bold tracking-widest uppercase">
            Add Items
          </p>
        </NavLink>

        <NavLink className={linkClasses} to="/list">
          <img className="w-4 h-4 opacity-80" src={assets.order_icon} alt="" />
          <p className="hidden md:block text-xs font-bold tracking-widest uppercase">
            List Items
          </p>
        </NavLink>

        <NavLink className={linkClasses} to="/orders">
          <img className="w-4 h-4 opacity-80" src={assets.order_icon} alt="" />
          <p className="hidden md:block text-xs font-bold tracking-widest uppercase">
            Orders
          </p>
        </NavLink>

        {/* --- CONDITIONAL HUMAN RESOURCES SECTION --- */}
        {role === "admin" && (
          <>
            <div className="h-[1px] w-10 bg-gray-300 my-4 ml-4"></div>
            <p className="text-[10px] font-bold tracking-[0.3em] text-gray-500 uppercase mb-4 pl-4">
              Human Resources
            </p>

            <NavLink className={linkClasses} to="/AddEmployee">
              <img
                className="w-4 h-4 opacity-80"
                src={assets.add_icon}
                alt=""
              />
              <p className="hidden md:block text-xs font-bold tracking-widest uppercase">
                Add Employee
              </p>
            </NavLink>

            <NavLink className={linkClasses} to="/EmployeeList">
              <img
                className="w-4 h-4 opacity-80"
                src={assets.order_icon}
                alt=""
              />
              <p className="hidden md:block text-xs font-bold tracking-widest uppercase">
                Employee List
              </p>
            </NavLink>
          </>
        )}
        {/* -------------------------------------------- */}

        <div className="h-[1px] w-10 bg-gray-300 my-4 ml-4"></div>
        <p className="text-[10px] font-bold tracking-[0.3em] text-gray-500 uppercase mb-4 pl-4">
          Partners & Feedback
        </p>

        {role === "admin" && (
          <NavLink className={linkClasses} to="/AddSupplier">
            <img className="w-4 h-4 opacity-80" src={assets.add_icon} alt="" />
            <p className="hidden md:block text-xs font-bold tracking-widest uppercase">
              Add Supplier
            </p>
          </NavLink>
        )}

        <NavLink className={linkClasses} to="/AddSupplierList">
          <img className="w-4 h-4 opacity-80" src={assets.order_icon} alt="" />
          <p className="hidden md:block text-xs font-bold tracking-widest uppercase">
            Supplier List
          </p>
        </NavLink>

        <NavLink className={linkClasses} to="/ShopReviews">
          <img className="w-4 h-4 opacity-80" src={assets.order_icon} alt="" />
          <p className="hidden md:block text-xs font-bold tracking-widest uppercase">
            Shop Reviews
          </p>
        </NavLink>

        {/* Usually UserList is also Admin only, but left it visible per your request */}

        <NavLink className={linkClasses} to="/UserList">
          <img className="w-4 h-4 opacity-80" src={assets.order_icon} alt="" />
          <p className="hidden md:block text-xs font-bold tracking-widest uppercase">
            Users List
          </p>
        </NavLink>
      </div>
    </div>
  );
};

export default Sidebar;
