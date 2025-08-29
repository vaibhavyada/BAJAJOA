const express = require("express");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());

// POST /bfhl route
app.post("/bfhl", (req, res) => {
  try {
    const { data } = req.body;

    if (!Array.isArray(data)) {
      return res.status(400).json({
        is_success: false,
        message: "Invalid input format, 'data' must be an array",
      });
    }

    let odd_numbers = [];
    let even_numbers = [];
    let alphabets = [];
    let special_characters = [];

    data.forEach((item) => {
      if (!isNaN(item)) {
        const num = parseInt(item, 10);
        if (num % 2 === 0) {
          even_numbers.push(item);
        } else {
          odd_numbers.push(item);
        }
      } else if (/^[a-zA-Z]+$/.test(item)) {
        alphabets.push(item);
      } else {
        special_characters.push(item);
      }
    });

    const sum = [...odd_numbers, ...even_numbers].reduce(
      (acc, n) => acc + parseInt(n, 10),
      0
    );

    const concat_string = alphabets
      .sort((a, b) => a.localeCompare(b, undefined, { sensitivity: "base" }))
      .map((str) => str.split("").reverse().join("")) // reverse each string
      .join("");

    res.json({
      is_success: true,
      user_id: "vaibhav_yadav_04052004",
      email: "vaibhav.yayav2022@vitstudent.ac.in",
      roll_number: "22BBS0030",
      odd_numbers,
      even_numbers,
      alphabets,
      special_characters,
      sum: sum.toString(),
      concat_string,
    });
  } catch (error) {
    res.status(500).json({
      is_success: false,
      message: "Server error",
      error: error.message,
    });
  }
});

// GET /bfhl route
app.get("/bfhl", (req, res) => {
  res.json({ operation_code: 1 });
});

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(` Server running on port ${PORT}`);
});
