require("dotenv").config();
const express = require("express");
const cors = require("cors");
const apiRoutes = require("./routes/apiRoutes");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.use("/api", apiRoutes);

app.get("/", (req, res) => {
  res.send("SkilZO Backend Running");
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
