import express from "express";
const app = express();
app.use(express.json());

app.post("/test", (req, res) => {
  console.log("Controller hit!");
  console.log(req.body);
  res.json({ msg: "Test OK", body: req.body });
});

app.listen(5000, () => console.log("Server running on port 5000"));
