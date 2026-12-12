
import { useEffect, useState } from "react";
import API from "../components/formschema/api";

function Projects() {

    const [projects, setProjects] = useState([]);
    const [teamMembers, setTeamMembers] = useState([]);
    const [editId, setEditId] = useState(null);

    const [form, setForm] = useState({
        projectName: "",
        description: "",
        clientName: "",
        startDate: "",
        dueDate: "",
        status: "Pending",
        priority: "Low",
        teamMembers: []
    });

    const fetchProjects = async () => {
        try {

            const response = await API.get("/api/projects");

            if (response.data.success === true) {
                setProjects(response.data.data);
            }

        } catch (error) {
            console.log("Error fetching projects:", error);
        }
    };


    // Fetch Team Members
    const fetchTeam = async () => {
        try {

            const response = await API.get("/api/team");

            console.log("Team API Response:", response.data);

            let members = [];

            if (Array.isArray(response.data)) {
                members = response.data;
            }
            else if (Array.isArray(response.data.team)) {
                members = response.data.team;
            }
            else if (Array.isArray(response.data.data)) {
                members = response.data.data;
            }
            else if (Array.isArray(response.data.members)) {
                members = response.data.members;
            }

            setTeamMembers(members);

            console.log("Team Members Loaded:", members);

        } catch (error) {
            console.log("Error fetching team:", error.response?.data || error.message);
        }
    };


    useEffect(() => {
        fetchProjects();
        fetchTeam();
    }, []);


    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };


    // Handle Multiple Team Members
    const handleTeamChange = (e) => {

        const selectedMembers = Array.from(
            e.target.selectedOptions,
            option => option.value
        );

        setForm({
            ...form,
            teamMembers: selectedMembers
        });
    };


    const handleSubmit = async (e) => {
        e.preventDefault();

        try {

            let response;

            if (editId) {
                response = await API.put(`/api/projects/${editId}`, form);
            } else {
                response = await API.post("/api/projects", form);
            }

            if (response.data.success === true) {

                alert(editId ? "Project Updated Successfully" : "Project Added Successfully");

                setForm({
                    projectName: "",
                    description: "",
                    clientName: "",
                    startDate: "",
                    dueDate: "",
                    status: "Pending",
                    priority: "Low",
                    teamMembers: []
                });

                setEditId(null);
                fetchProjects();
            }

        } catch (error) {
            console.log(error);
            alert(error.response?.data?.message || "Something went wrong");
        }
    };


    const handleEdit = (project) => {

        setEditId(project._id);

        setForm({
            projectName: project.projectName,
            description: project.description,
            clientName: project.clientName,
            startDate: project.startDate?.slice(0, 10),
            dueDate: project.dueDate?.slice(0, 10),
            status: project.status,
            priority: project.priority,
            teamMembers: project.teamMembers?.map(member =>
                typeof member === "string" ? member : member._id
            ) || []
        });
    };


    const handleDelete = async (id) => {

        if (!window.confirm("Are you sure you want to delete this project?")) {
            return;
        }

        try {

            const response = await API.delete(`/api/projects/${id}`);

            if (response.data.success === true) {
                alert("Project Deleted Successfully");
                fetchProjects();
            }

        } catch (error) {
            console.log(error);
        }
    };


    const handleCancel = () => {

        setEditId(null);

        setForm({
            projectName: "",
            description: "",
            clientName: "",
            startDate: "",
            dueDate: "",
            status: "Pending",
            priority: "Low",
            teamMembers: []
        });
    };


    return (
        <div className="min-h-screen bg-gray-100 p-6">

            <h1 className="text-3xl font-bold text-gray-800 mb-6">
                Project Management
            </h1>

            <form onSubmit={handleSubmit} className="bg-white p-6 rounded-xl shadow-lg mb-8">

                <h2 className="text-xl font-bold mb-5">
                    {editId ? "Update Project" : "Create Project"}
                </h2>

                <div className="grid grid-cols-2 gap-4">

                    <input
                        type="text"
                        name="projectName"
                        placeholder="Project Name"
                        value={form.projectName}
                        onChange={handleChange}
                        className="border p-3 rounded-lg"
                        required
                    />

                    <input
                        type="text"
                        name="clientName"
                        placeholder="Client Name"
                        value={form.clientName}
                        onChange={handleChange}
                        className="border p-3 rounded-lg"
                        required
                    />

                    <textarea
                        name="description"
                        placeholder="Project Description"
                        value={form.description}
                        onChange={handleChange}
                        className="border p-3 rounded-lg col-span-2"
                        required
                    />

                    <div>
                        <label className="block font-medium mb-2">Start Date</label>
                        <input
                            type="date"
                            name="startDate"
                            value={form.startDate}
                            onChange={handleChange}
                            className="border p-3 rounded-lg w-full"
                            required
                        />
                    </div>

                    <div>
                        <label className="block font-medium mb-2">Due Date</label>
                        <input
                            type="date"
                            name="dueDate"
                            value={form.dueDate}
                            onChange={handleChange}
                            className="border p-3 rounded-lg w-full"
                            required
                        />
                    </div>

                    <select
                        name="priority"
                        value={form.priority}
                        onChange={handleChange}
                        className="border p-3 rounded-lg"
                    >
                        <option value="Low">Low Priority</option>
                        <option value="Medium">Medium Priority</option>
                        <option value="High">High Priority</option>
                    </select>

                    <select
                        name="status"
                        value={form.status}
                        onChange={handleChange}
                        className="border p-3 rounded-lg"
                    >
                        <option value="Pending">Pending</option>
                        <option value="In Progress">In Progress</option>
                        <option value="Completed">Completed</option>
                    </select>


                    {/* Assign Multiple Team Members */}
                    <div className="col-span-2">

                        <label className="block font-medium mb-2">
                            Assign Team Members (Hold Ctrl to select multiple)
                        </label>

                        <select
                            name="teamMembers"
                            multiple
                            value={form.teamMembers}
                            onChange={handleTeamChange}
                            className="border p-3 rounded-lg w-full"
                        >

                            {teamMembers.map((member) => (
                                <option key={member._id} value={member._id}>
                                    {member.name} - {member.role}
                                </option>
                            ))}

                        </select>

                        {teamMembers.length === 0 && (
                            <p className="text-red-500 mt-2">
                                No team members available. Please add team members first.
                            </p>
                        )}

                    </div>

                </div>


                <div className="flex gap-3 mt-5">

                    <button
                        type="submit"
                        className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
                    >
                        {editId ? "Update Project" : "Add Project"}
                    </button>

                    {editId && (
                        <button
                            type="button"
                            onClick={handleCancel}
                            className="bg-gray-500 text-white px-6 py-3 rounded-lg"
                        >
                            Cancel
                        </button>
                    )}

                </div>

            </form>


            <h2 className="text-xl font-bold mb-4">
                All Projects ({projects.length})
            </h2>

            <div className="bg-white rounded-xl shadow-lg overflow-x-auto">

                <table className="w-full border-collapse">

                    <thead className="bg-blue-900 text-white">

                        <tr>
                            <th className="border p-3">S.No</th>
                            <th className="border p-3">Project Name</th>
                            <th className="border p-3">Client</th>
                            <th className="border p-3">Start Date</th>
                            <th className="border p-3">Due Date</th>
                            <th className="border p-3">Team Members</th>
                            <th className="border p-3">Priority</th>
                            <th className="border p-3">Status</th>
                            <th className="border p-3">Actions</th>
                        </tr>

                    </thead>


                    <tbody>

                        {projects.map((project, index) => (

                            <tr key={project._id} className="hover:bg-blue-50">

                                <td className="border p-3 text-center">{index + 1}</td>
                                <td className="border p-3">{project.projectName}</td>
                                <td className="border p-3">{project.clientName}</td>
                                <td className="border p-3">{project.startDate?.slice(0, 10)}</td>
                                <td className="border p-3">{project.dueDate?.slice(0, 10)}</td>

                                <td className="border p-3">
                                    {project.teamMembers?.length > 0
                                        ? project.teamMembers.map(member =>
                                            typeof member === "object"
                                                ? member.name
                                                : member
                                        ).join(", ")
                                        : "No Members Assigned"}
                                </td>

                                <td className="border p-3">{project.priority}</td>
                                <td className="border p-3">{project.status}</td>

                                <td className="border p-3">

                                    <button
                                        onClick={() => handleEdit(project)}
                                        className="bg-yellow-500 text-white px-3 py-1 rounded mr-2"
                                    >
                                        Edit
                                    </button>

                                    <button
                                        onClick={() => handleDelete(project._id)}
                                        className="bg-red-600 text-white px-3 py-1 rounded"
                                    >
                                        Delete
                                    </button>

                                </td>

                            </tr>

                        ))}


                        {projects.length === 0 && (
                            <tr>
                                <td colSpan="9" className="text-center p-5">
                                    No Projects Found
                                </td>
                            </tr>
                        )}

                    </tbody>

                </table>

            </div>

        </div>
    );
}

export default Projects;
