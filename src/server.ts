import express from "express";
import cors from "cors";
import eventRoutes from "./routes/eventRoutes";

const app = express();

app.use(cors()); // ✅ allow frontend requests
app.use(express.json());

app.use("/", eventRoutes);

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
