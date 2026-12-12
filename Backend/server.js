
const dotenv = require("dotenv");
dotenv.config();

const express = require("express");
const cors = require("cors");

const connectDB = require("./config/db");

const userRoutes = require("./routes/userRoutes");
const authRoutes = require("./routes/authRoutes");

const limiter = require("./middleware/ratelimitmiddleware");
const errormiddleware = require("./middleware/errorhandlingmiddleware");
const taskRoutes = require("./routes/taskRoutes");
const teamRoutes = require("./routes/teamRoutes");
const projectsRoutes = require("./routes/projectsRoutes");

const app = express();

connectDB();

const allowedorigins = ["http://localhost:5173","https://fsd-mern-indol.vercel.app"];

const corsOptions = {
    origin: function (origin, callback) {
        if (!origin ) {
            return callback(null, true);
        }
        if( allowedorigins.includes(origin)){
            callback(null,true);
        }
        else {
            return callback(new Error("Not allowed by CORS"));
        }
    },
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],
    allowedHeaders: ["Content-Type", "Authorization"]
};

app.use(cors(corsOptions));
app.use(express.json());
app.use(limiter);
app.use("/api/users",limiter,userRoutes);
app.use("/api/auth",limiter,authRoutes);

app.use("/api/tasks", taskRoutes);
app.use("/api/team", teamRoutes);
app.use("/api/projects", projectsRoutes);

app.use(errormiddleware);

app.listen(5001, () => {
    console.log("Server is running on port 5001");
});
