
import { useEffect } from "react";
import { useState } from "react";
import API from "../../components/formschema/api";

function Userdetails() {

    const [userdata, setUserdata] = useState([]);

    useEffect(() => {

        const getdata = async () => {
            try {
                const token=localStorage.getItem("token")
                const response = await API.get("/api/users/getUsers",{
                    headers:{
                        Authorization:`Bearer ${token}`//bearer+token
                    }
                });

                if (response.data.success === true) {
                    setUserdata(response.data.data);
                } else {
                    console.log(response.data.message);
                }

            } catch (error) {
                console.error(error.response.data);
            }
        };

        getdata();

    }, []);

    return (
        <div className="min-h-screen bg-gray-100 p-6">

            <h1 className="text-3xl font-bold text-gray-800 mb-6">
                Admin Dashboard
            </h1>

            <div className="bg-white p-6 rounded-xl shadow-lg overflow-x-auto">

                <h2 className="text-2xl font-bold text-gray-700 mb-5">
                    User Details
                </h2>

                <table className="w-full border-collapse">

                    <thead className="bg-blue-900 text-white">
                        <tr>
                            <th className="border border-gray-300 p-4 font-bold text-center">S.no</th>
                            <th className="border border-gray-300 p-4 font-bold text-center">User ID</th>
                            <th className="border border-gray-300 p-4 font-bold text-center">Name</th>
                            <th className="border border-gray-300 p-4 font-bold text-center">Email</th>
                            <th className="border border-gray-300 p-4 font-bold text-center">Age</th>
                        </tr>
                    </thead>

                    <tbody>
                        {userdata.map((user, index) => (
                            <tr key={user._id} className="hover:bg-blue-50">

                                <td className="border border-gray-300 p-4 text-center">
                                    {index + 1}
                                </td>

                                <td className="border border-gray-300 p-4 text-center">
                                    {user._id}
                                </td>

                                <td className="border border-gray-300 p-4 text-center font-medium">
                                    {user.name}
                                </td>

                                <td className="border border-gray-300 p-4 text-center">
                                    {user.email}
                                </td>

                                <td className="border border-gray-300 p-4 text-center">
                                    {user.age}
                                </td>

                            </tr>
                        ))}
                    </tbody>

                </table>

            </div>
        </div>
    );
}

export default Userdetails;
