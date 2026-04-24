const Joi = require('joi')

// add student
const addStudentValidation = Joi.object({
    name: Joi.string().min(2).required(),
    rollNo: Joi.string().required(),
    classId: Joi.string().required(),
    // course: Joi.string().valid("BTECH", "BCA", "MBA").required(),
    // semester: Joi.number().min(1).max(8).required(),
    year: Joi.number().min(2020).max(2030).required(),
    password: Joi.string().min(6).required(),
    email: Joi.string().email().optional(),
})

const updateStudentValidation = Joi.object({
    name: Joi.string().min(2).optional(),
    classId: Joi.string().optional(),

    // course: Joi.string().valid("BTECH", "BCA", "MBA").optional(),
    // semester: Joi.number().min(1).max(8).optional(),
    year: Joi.number().min(2020).max(2030).optional(),
    password: Joi.string().min(6).optional(),
    email: Joi.string().email().optional(),
})

module.exports = { addStudentValidation, updateStudentValidation }