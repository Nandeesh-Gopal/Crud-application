
const db = require("../config/db.js");

// 1. Get all column names
function getColumnName(req, res) {
    db.query("SHOW COLUMNS FROM student", (err, result) => {
        if (err) {
            console.log(err);
            return res.status(500).json({
                msg: "Error while fetching the table details"
            });
        }

        return res.json(result);
    });
}

// 2. Delete a column
function deleteField(req, res) {
    const { field } = req.body;

    if (!field || field === "id") {
        return res.status(400).json({
            msg: "Invalid field"
        });
    }

    db.query("SHOW COLUMNS FROM student", (err, result) => {
        if (err) {
            console.log(err);
            return res.status(500).json({
                msg: "Error checking columns"
            });
        }

        const allowedColumns = result.map(col => col.Field);

        if (!allowedColumns.includes(field)) {
            return res.status(400).json({
                msg: "Column does not exist"
            });
        }

        const sql = `ALTER TABLE student DROP COLUMN \`${field}\``;

        db.query(sql, (err) => {
            if (err) {
                console.log(err);
                return res.status(500).json({
                    msg: "Some error while deleting a column"
                });
            }

            return res.json({
                msg: "Deletion Done"
            });
        });
    });
}

// 3. Add a new column
function addNewField(req, res) {
    const { field, type } = req.body;

    if (!field || !/^[a-zA-Z][a-zA-Z0-9_]*$/.test(field)) {
        return res.status(400).json({
            msg: "Invalid field name"
        });
    }

    const allowedTypes = ["VARCHAR(50)", "INT", "DATE"];

    if (!type || !allowedTypes.includes(type.toUpperCase())) {
        return res.status(400).json({
            msg: "Invalid field type"
        });
    }

    const sql = `ALTER TABLE student ADD COLUMN \`${field}\` ${type.toUpperCase()}`;

    db.query(sql, (err) => {
        if (err) {
            console.log(err);
            return res.status(500).json({
                msg: "Error while adding new field"
            });
        }

        return res.json({
            msg: "Field added successfully"
        });
    });
}

module.exports = {
    getColumnName,
    deleteField,
    addNewField
};
