const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.post("/run", (req, res) => {
  const { language, code, input } = req.body;

  res.json({
    output: `Language: ${language}
Code received successfully!
Input: ${input}`
  });
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});