let students = [
    { id:1, name: 'John Doe', age:20, branch:'CS', college:'ATME' },
    { id:2, name: 'Jane Smith', age:22, branch:'Math', college:'ATME' }
];

const getAllStudents = () => students;

const getStudentById = (id) => students.find(s => s.id == id);

const createStudent = (student) => {
    students.push(student);
    return student;
};

const updateStudent = (id, data) => {
    const student = students.find(s => s.id == id);

    if(student){
        student.name = data.name;
        student.age = data.age;
    }

    return student;
};

const deleteStudent = (id) => {
    const index = students.findIndex(s => s.id == id);

    if(index !== -1){
        students.splice(index,1);
        return true;
    }
};

module.exports = {
    getAllStudents,
    getStudentById,
    createStudent,
    updateStudent,
    deleteStudent
};