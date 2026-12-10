
import { useEffect, useState } from "react";

function Team() {

    const API = "http://localhost:5001/api/team";

    const [team, setTeam] = useState([]);
    const [editId, setEditId] = useState(null);

    const [form, setForm] = useState({
        name: "",
        email: "",
        phone: "",
        role: "Technician",
        status: "Active"
    });

    const fetchTeam = async () => {
        try {

            const response = await fetch(API);
            const data = await response.json();

            if (response.ok) {
                setTeam(data.team);
            }

        } catch (error) {
            console.log("Error fetching team:", error);
        }
    };

    useEffect(() => {
        fetchTeam();
    }, []);

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {

            const response = await fetch(
                editId ? `${API}/${editId}` : API,
                {
                    method: editId ? "PUT" : "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(form)
                }
            );

            const data = await response.json();

            if (!response.ok) {
                alert(data.message || "Something went wrong");
                return;
            }

            alert(editId ? "Team Updated Successfully" : "Team Member Added Successfully");

            setForm({
                name: "",
                email: "",
                phone: "",
                role: "Technician",
                status: "Active"
            });

            setEditId(null);
            fetchTeam();

        } catch (error) {
            console.log("Error saving team:", error);
        }
    };

    const handleEdit = (member) => {

        setEditId(member._id);

        setForm({
            name: member.name,
            email: member.email,
            phone: member.phone,
            role: member.role,
            status: member.status
        });
    };

    const handleDelete = async (id) => {

        if (!window.confirm("Are you sure you want to delete?")) {
            return;
        }

        try {

            const response = await fetch(`${API}/${id}`, {
                method: "DELETE"
            });

            const data = await response.json();

            if (!response.ok) {
                alert(data.message || "Delete failed");
                return;
            }

            alert("Team Member Deleted Successfully");
            fetchTeam();

        } catch (error) {
            console.log("Error deleting team:", error);
        }
    };

    const handleCancel = () => {

        setEditId(null);

        setForm({
            name: "",
            email: "",
            phone: "",
            role: "Technician",
            status: "Active"
        });
    };

    return (
        <div className="p-6 bg-gray-100 min-h-screen">

            <h1 className="text-3xl font-bold mb-6">
                Team Management
            </h1>

            <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow mb-8">

                <h2 className="text-xl font-semibold mb-4">
                    {editId ? "Update Team Member" : "Add Team Member"}
                </h2>

                <div className="grid grid-cols-2 gap-4">

                    <input
                        type="text"
                        name="name"
                        placeholder="Enter Name"
                        value={form.name}
                        onChange={handleChange}
                        className="border p-3 rounded"
                        required
                    />

                    <input
                        type="email"
                        name="email"
                        placeholder="Enter Email"
                        value={form.email}
                        onChange={handleChange}
                        className="border p-3 rounded"
                        required
                    />

                    <input
                        type="text"
                        name="phone"
                        placeholder="Enter Phone Number"
                        value={form.phone}
                        onChange={handleChange}
                        className="border p-3 rounded"
                        required
                    />

                    <select
                        name="role"
                        value={form.role}
                        onChange={handleChange}
                        className="border p-3 rounded"
                    >
                        <option value="Technician">Technician</option>
                        <option value="Manager">Manager</option>
                        <option value="Support">Support</option>
                        <option value="Admin">Admin</option>
                    </select>

                    <select
                        name="status"
                        value={form.status}
                        onChange={handleChange}
                        className="border p-3 rounded"
                    >
                        <option value="Active">Active</option>
                        <option value="Inactive">Inactive</option>
                    </select>

                </div>

                <div className="mt-4 flex gap-3">

                    <button
                        type="submit"
                        className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700"
                    >
                        {editId ? "Update Team" : "Add Team"}
                    </button>

                    {editId && (
                        <button
                            type="button"
                            onClick={handleCancel}
                            className="bg-gray-500 text-white px-6 py-2 rounded"
                        >
                            Cancel
                        </button>
                    )}

                </div>

            </form>


            <h2 className="text-xl font-semibold mb-4">
                All Team Members ({team.length})
            </h2>

            <div className="overflow-x-auto bg-white rounded-lg shadow">

                <table className="w-full border-collapse">

                    <thead className="bg-gray-200">

                        <tr>
                            <th className="border p-3">S.No</th>
                            <th className="border p-3">Name</th>
                            <th className="border p-3">Email</th>
                            <th className="border p-3">Phone</th>
                            <th className="border p-3">Role</th>
                            <th className="border p-3">Status</th>
                            <th className="border p-3">Actions</th>
                        </tr>

                    </thead>

                    <tbody>

                        {team.map((member, index) => (

                            <tr key={member._id}>

                                <td className="border p-3">{index + 1}</td>
                                <td className="border p-3">{member.name}</td>
                                <td className="border p-3">{member.email}</td>
                                <td className="border p-3">{member.phone}</td>
                                <td className="border p-3">{member.role}</td>
                                <td className="border p-3">{member.status}</td>

                                <td className="border p-3">

                                    <button
                                        onClick={() => handleEdit(member)}
                                        className="bg-yellow-500 text-white px-3 py-1 rounded mr-2"
                                    >
                                        Edit
                                    </button>

                                    <button
                                        onClick={() => handleDelete(member._id)}
                                        className="bg-red-600 text-white px-3 py-1 rounded"
                                    >
                                        Delete
                                    </button>

                                </td>

                            </tr>

                        ))}

                        {team.length === 0 && (
                            <tr>
                                <td colSpan="7" className="text-center p-4">
                                    No Team Members Found
                                </td>
                            </tr>
                        )}

                    </tbody>

                </table>

            </div>

        </div>
    );
}

export default Team;
