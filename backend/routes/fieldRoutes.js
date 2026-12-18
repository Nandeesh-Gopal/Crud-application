
const express = require("express");
const router = express.Router();

const {
    getColumnName,
    deleteField,
    addNewField
} = require("../controllers/fieldController.js");

// Get column names
router.get("/getcolumnname", getColumnName);

// Delete a column
router.delete("/deleteField", deleteField);

// Add a new column
router.post("/addnewfield", addNewField);

module.exports = router;
