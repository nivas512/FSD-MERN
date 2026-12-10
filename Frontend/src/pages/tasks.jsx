
import { useEffect, useState } from "react";

function Tasks() {

    const API = "http://localhost:5001/api/tasks";

    const [tasks, setTasks] = useState([]);
    const [editId, setEditId] = useState(null);
    const [loading, setLoading] = useState(false);

    const [form, setForm] = useState({
        title: "",
        description: "",
        assignedTo: "",
        priority: "Low",
        dueDate: "",
        status: "Pending"
    });

    const fetchTasks = async () => {
        try {
            const response = await fetch(API);
            const data = await response.json();

            if (response.ok) {
                setTasks(data.tasks);
            }
        } catch (error) {
            console.log("Error fetching tasks:", error);
        }
    };

    useEffect(() => {
        fetchTasks();
    }, []);

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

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

            alert(editId ? "Task Updated Successfully" : "Task Created Successfully");

            setForm({
                title: "",
                description: "",
                assignedTo: "",
                priority: "Low",
                dueDate: "",
                status: "Pending"
            });

            setEditId(null);
            fetchTasks();

        } catch (error) {
            console.log("Error saving task:", error);
        } finally {
            setLoading(false);
        }
    };

    const handleEdit = (task) => {
        setEditId(task._id);

        setForm({
            title: task.title,
            description: task.description,
            assignedTo: task.assignedTo,
            priority: task.priority,
            dueDate: task.dueDate ? task.dueDate.split("T")[0] : "",
            status: task.status
        });
    };

    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete this task?")) {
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

            alert("Task Deleted Successfully");
            fetchTasks();

        } catch (error) {
            console.log("Error deleting task:", error);
        }
    };

    const handleStatus = async (id, status) => {
        try {
            const response = await fetch(`${API}/${id}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ status })
            });

            if (response.ok) {
                fetchTasks();
            }
        } catch (error) {
            console.log("Error updating status:", error);
        }
    };

    const handleCancel = () => {
        setEditId(null);

        setForm({
            title: "",
            description: "",
            assignedTo: "",
            priority: "Low",
            dueDate: "",
            status: "Pending"
        });
    };

    return (
        <div className="p-6">

            <h1 className="text-3xl font-bold mb-6">
                Task Management
            </h1>

            <form
                onSubmit={handleSubmit}
                className="bg-white shadow-md rounded-lg p-6 mb-8"
            >

                <h2 className="text-xl font-semibold mb-4">
                    {editId ? "Update Task" : "Create Task"}
                </h2>

                <div className="grid grid-cols-2 gap-4">

                    <input
                        type="text"
                        name="title"
                        placeholder="Task Title"
                        value={form.title}
                        onChange={handleChange}
                        className="border p-3 rounded"
                        required
                    />

                    <input
                        type="text"
                        name="assignedTo"
                        placeholder="Assigned To"
                        value={form.assignedTo}
                        onChange={handleChange}
                        className="border p-3 rounded"
                        required
                    />

                    <textarea
                        name="description"
                        placeholder="Task Description"
                        value={form.description}
                        onChange={handleChange}
                        className="border p-3 rounded col-span-2"
                        required
                    />

                    <select
                        name="priority"
                        value={form.priority}
                        onChange={handleChange}
                        className="border p-3 rounded"
                    >
                        <option value="Low">Low</option>
                        <option value="Medium">Medium</option>
                        <option value="High">High</option>
                    </select>

                    <input
                        type="date"
                        name="dueDate"
                        value={form.dueDate}
                        onChange={handleChange}
                        className="border p-3 rounded"
                        required
                    />

                </div>

                <div className="mt-4 flex gap-3">

                    <button
                        type="submit"
                        disabled={loading}
                        className="bg-blue-600 text-white px-6 py-2 rounded"
                    >
                        {loading ? "Saving..." : editId ? "Update Task" : "Create Task"}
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
                All Tasks ({tasks.length})
            </h2>

            <div className="overflow-x-auto">

                <table className="w-full border-collapse border">

                    <thead className="bg-gray-200">
                        <tr>
                            <th className="border p-3">S.No</th>
                            <th className="border p-3">Title</th>
                            <th className="border p-3">Description</th>
                            <th className="border p-3">Assigned To</th>
                            <th className="border p-3">Priority</th>
                            <th className="border p-3">Status</th>
                            <th className="border p-3">Due Date</th>
                            <th className="border p-3">Actions</th>
                        </tr>
                    </thead>

                    <tbody>

                        {tasks.map((task, index) => (

                            <tr key={task._id}>

                                <td className="border p-3">{index + 1}</td>
                                <td className="border p-3">{task.title}</td>
                                <td className="border p-3">{task.description}</td>
                                <td className="border p-3">{task.assignedTo}</td>
                                <td className="border p-3">{task.priority}</td>

                                <td className="border p-3">
                                    <select
                                        value={task.status}
                                        onChange={(e) =>
                                            handleStatus(task._id, e.target.value)
                                        }
                                        className="border p-2 rounded"
                                    >
                                        <option value="Pending">Pending</option>
                                        <option value="In Progress">In Progress</option>
                                        <option value="Completed">Completed</option>
                                    </select>
                                </td>

                                <td className="border p-3">
                                    {task.dueDate
                                        ? new Date(task.dueDate).toLocaleDateString()
                                        : "-"}
                                </td>

                                <td className="border p-3">

                                    <button
                                        onClick={() => handleEdit(task)}
                                        className="bg-yellow-500 text-white px-3 py-1 rounded mr-2"
                                    >
                                        Edit
                                    </button>

                                    <button
                                        onClick={() => handleDelete(task._id)}
                                        className="bg-red-600 text-white px-3 py-1 rounded"
                                    >
                                        Delete
                                    </button>

                                </td>

                            </tr>

                        ))}

                    </tbody>

                </table>

            </div>

        </div>
    );
}

export default Tasks;
