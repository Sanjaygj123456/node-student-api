const getAllStudents = (req, res) => {
    res.json([
        { id:1, name:'John Doe', age:20 },
        { id:2, name:'Jane Smith', age:22 }
    ]);
};

const createStudent = (req, res) => {
    const student = req.body;

    res.json({
        message: "Student created",
        student: student
    });
};

module.exports = {
    getAllStudents,
    createStudent
};