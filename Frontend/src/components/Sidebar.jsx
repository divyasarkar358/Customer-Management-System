import {
  FaHome,
  FaUsers,
  FaUserPlus,
  FaChartBar,
  FaSignOutAlt
} from "react-icons/fa";

import { NavLink, useNavigate } from "react-router-dom";

function Sidebar({ isOpen }) {

  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("user");
    navigate("/");
  };

  return (

    <aside className={isOpen ? "sidebar open" : "sidebar"}>

      <div>

        <div className="logo">

          <h2>TrustHive</h2>

          

        </div>

        <ul className="menu">

          <li>
            <NavLink to="/dashboard">
              <FaHome className="menuIcon"/>
              Dashboard
            </NavLink>
          </li>

          <li>
            <NavLink to="/customers">
              <FaUsers className="menuIcon"/>
              Customers
            </NavLink>
          </li>

          <li>
            <NavLink to="/add-customer">
              <FaUserPlus className="menuIcon"/>
              Add Customer
            </NavLink>
          </li>

          <li>
            <NavLink to="/analytics">
              <FaChartBar className="menuIcon"/>
              Analytics
            </NavLink>
          </li>

        </ul>

      </div>

      <button
        className="logout"
        onClick={logout}
      >
        <FaSignOutAlt />
        Logout
      </button>

    </aside>

  );

}

export default Sidebar;