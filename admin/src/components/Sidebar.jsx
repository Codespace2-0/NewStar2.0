import { NavLink } from 'react-router-dom'
import { assets } from '../assets/assets'

const Sidebar = () => {
  return (
    <div className="w-[18%] h-[calc(100vh-6rem)]  fixed top-24 left-0 border-r-2 overflow-y-auto  pb-8">
  <div className="flex flex-col gap-4 pt-6 pl-[20%] text-[15px]">

    <NavLink className="flex items-center gap-3 border border-gray-300 border-r-0 px-3 py-2 rounded-l" to="/add">
      <img className="w-5 h-5" src={assets.add_icon} alt="" />
      <p className="hidden md:block">Add Items</p>
    </NavLink>

    <NavLink className="flex items-center gap-3 border border-gray-300 border-r-0 px-3 py-2 rounded-l" to="/list">
      <img className="w-5 h-5" src={assets.order_icon} alt="" />
      <p className="hidden md:block">List Items</p>
    </NavLink>

    <NavLink className="flex items-center gap-3 border border-gray-300 border-r-0 px-3 py-2 rounded-l" to="/orders">
      <img className="w-5 h-5" src={assets.order_icon} alt="" />
      <p className="hidden md:block">Orders</p>
    </NavLink>

    <NavLink className="flex items-center gap-3 border border-gray-300 border-r-0 px-3 py-2 rounded-l" to="/AddEmployee">
      <img className="w-5 h-5" src={assets.add_icon} alt="" />
      <p className="hidden md:block">Add Employee</p>
    </NavLink>

    <NavLink className="flex items-center gap-3 border border-gray-300 border-r-0 px-3 py-2 rounded-l" to="/AddSupplier">
      <img className="w-5 h-5" src={assets.add_icon} alt="" />
      <p className="hidden md:block">Add Supplier</p>
    </NavLink>

    <NavLink className="flex items-center gap-3 border border-gray-300 border-r-0 px-3 py-2 rounded-l" to="/AddSupplierList">
      <img className="w-5 h-5" src={assets.order_icon} alt="" />
      <p className="hidden md:block">Supplier List</p>
    </NavLink>

    <NavLink className="flex items-center gap-3 border border-gray-300 border-r-0 px-3 py-2 rounded-l" to="/EmployeeList">
      <img className="w-5 h-5" src={assets.order_icon} alt="" />
      <p className="hidden md:block">Employee List</p>
    </NavLink>

    <NavLink className="flex items-center gap-3 border border-gray-300 border-r-0 px-3 py-2 rounded-l" to="/ShopReviews">
      <img className="w-5 h-5" src={assets.order_icon} alt="" />
      <p className="hidden md:block">Shop Reviews List</p>
    </NavLink>

    <NavLink className="flex items-center gap-3 border border-gray-300 border-r-0 px-3 py-2 rounded-l" to="/UserList">
      <img className="w-5 h-5" src={assets.order_icon} alt="" />
      <p className="hidden md:block">Users List</p>
    </NavLink>

  </div>
</div>

  )
}

export default Sidebar