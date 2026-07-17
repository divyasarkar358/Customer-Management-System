import {
  FaBars,
  FaBell,
  FaUserCircle
} from "react-icons/fa";

import { useState } from "react";

function Navbar({ toggleSidebar }) {

  const [showProfile, setShowProfile] = useState(false);

  // Get logged-in username from localStorage
  const username = localStorage.getItem("username") || "Guest";

  return (

    <div className="navbar">

      <div className="navLeft">

        <button
          className="menuBtn"
          onClick={toggleSidebar}
        >
          <FaBars />
        </button>

        <h2>Customer Management System</h2>

      </div>

      <div className="navRight">

        <FaBell className="topIcon" />

        <div className="profileArea">

          <FaUserCircle
            className="profile"
            onClick={() => setShowProfile(!showProfile)}
          />

          {showProfile && (

            <div className="profileMenu">

              <h4>{username}</h4>

              <p>Username : {username}</p>

              <hr />

              <button
                onClick={() => {
                  localStorage.removeItem("username");
                  window.location = "/";
                }}
              >
                Logout
              </button>

            </div>

          )}

        </div>

      </div>

    </div>

  );

}

export default Navbar;