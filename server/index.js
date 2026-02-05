const express = require("express");
const cors = require("cors");


const app = express();

app.use(express.json());
app.use(cors(
    {
        origin: ["http://localhost:5173",
            //production
            "http://77.37.47.79:4000"
        ],
        credentials: true,
    }
));

// API route
app.get("/api/message", (req, res) => {
    res.json({ message: "Hello from chaicode server" });
});

const PORT = 4000;

app.listen(PORT, "0.0.0.0", () =>
    console.log(`Server is running at http://localhost:${PORT}`)
);
