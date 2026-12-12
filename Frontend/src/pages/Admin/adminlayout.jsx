
import { Link, Outlet } from "react-router-dom";

function Admin() {
    return (
        <div className="min-h-screen bg-gray-100">
            <nav className="bg-blue-900 text-white p-5 flex gap-10 items-center">

                <Link to={"/adminlayout/admindashboard"} className="font-bold text-lg hover:text-yellow-300">
                    Dashboard
                </Link>

                <Link to={"/adminlayout/userDetails"} className="font-bold text-lg hover:text-yellow-300">
                    Userdetails
                </Link>

                <Link to={"/adminlayout/admintasks"} className="font-bold text-lg hover:text-yellow-300">
                    Tasks
                </Link>

                <Link to={"/adminlayout/team"} className="font-bold text-lg hover:text-yellow-300">
                    Team
                </Link>

                <Link to={"/adminlayout/settings"} className="font-bold text-lg hover:text-yellow-300">
                    Settings
                </Link>
                <Link to={"/adminlayout/projects"} className="font-bold text-lg hover:text-yellow-300">
                    Projects
                </Link>

            </nav>

            <div className="p-6">
                <Outlet/>
            </div>

        </div>
      );
}

export default Admin;
