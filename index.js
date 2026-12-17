const express = require("express");
const usersRoutes = require("./routes/users.routes");

const app = express();

app.use(express.json());

app.use((req, res, next) => {
  console.log(req.method, req.url);
  next();
});

app.get("/", (req, res) => {
  res.send("Blog API is alive!");
});

app.use("/users", usersRoutes);

app.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});