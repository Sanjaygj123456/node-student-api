const courseService = require('../services/courseService');

const getCourses = (req,res)=>{
    res.json(courseService.getCourses());
};

const createCourse = (req,res)=>{
    const course = courseService.createCourse(req.body);
    res.json({message:"Course created", course});
};

module.exports = {
    getCourses,
    createCourse
};