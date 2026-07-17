import { useState } from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import AddCustomer from "../pages/AddCustomer";
function Layout({ children , onSearch }) {

    const [sidebarOpen, setSidebarOpen] = useState(false);

    const toggleSidebar = () => {
        setSidebarOpen(!sidebarOpen);
    };

    return (

        <div className="dashboardLayout">

            <Sidebar isOpen={sidebarOpen} />

            <div className={`main ${sidebarOpen ? "mainShift" : ""}`}>

             <Navbar
    toggleSidebar={toggleSidebar}
    onSearch={onSearch}
/>

                <div className="pageContent">

                    {children}

                </div>

            </div>

        </div>

    );

}

export default Layout;