const bcrypt = require('bcrypt')
const Student = require('../models/student')
const User = require('../models/user')
const Class = require('../models/class')
const { addStudentValidation, updateStudentValidation } = require("../validation/studentValidation")

class StudentController {
    static addStudent = async (req, res) => {
        try {
            // add validation
            const { error } = addStudentValidation.validate(req.body)
            if (error) {
                return res.status(400).json({ message: error.details[0].message })
            }

            // console.log(req.body)
            const { name, rollNo, classId, year, password, email } = req.body
            //check if rollNo is exist
            const existRollNo = await Student.findOne({ rollNo })
            if (existRollNo) {
                return res.status(400).json({ message: `${rollNo} Roll No. is already Exist` })
            }

            //class Check
            if (!await Class.findById(classId))
                return res.status(404).json({ message: `This class ${classId} Id is not Found` })

            //if user forgot email then we can add manually add
            const studentMail = email || `${rollNo}@college.com`
            //     if (await User.findOne({ email: studentEmail }))
            // return res.status(400).json({ message: "Email already exists" });

            //check duplocate email
            const existMail = await User.findOne({ email: studentMail })
            if (existMail) {
                return res.status(400).json({ message: `${studentMail} is already exist` })
            }

            //hashed password
            const hashed = await bcrypt.hash(password, 10)

            const user = await User.create({
                name,
                email: studentMail,
                password: hashed,
                // role: "student",


            })

            //create student
            const student = await Student.create({
                user: user._id,
                rollNo,
                class: classId,
                year
            })
            return res.status(200).json({ message: "Student Added Successfully", student })
        } catch (error) {
            console.log(error)
            //handle duplicate email error
            if (error.code === 11000 && error.keyPattern?.email) {
                return res.status(400).json({ message: "Email already exist" })
            }
            return res.status(500).json({ message: "server error" })
        }
    }

    static async getAllStudents(req, res) {
        try {
            const students = await Student.find().populate("user", "name email role").populate("class", "course semester")
            // console.log(students);
            res.status(200).json(students);
        } catch (error) {
            return res.status(500).json({ message: "server error" });
        }
    }

    static getStudentById = async (req, res) => {
        try {
            const { id } = req.params
            // console.log(id)

            const student = await Student.findById(id).populate("user", "name roll").populate("class", "course semester")
            //  console.log(student)

            if (!student) {
                return res.status(404).json({ message: "Student Not Found" })
            }

            res.status(200).json({ student })

        } catch (error) {
            return res.status(500).json({ message: error.message })
        }
    }

    static async deleteById(req, res) {
        try {
            const { id } = req.params;

            // If no id provided
            if (!id) {
                return res.status(400).json({ message: "Id is required" });
            }

            const student = await Student.findById(id);

            // If no student found
            if (!student) {
                return res.status(404).json({ message: `Student with id ${id} not found` });
            }

            await User.findByIdAndDelete(student.user)

            await Student.findByIdAndDelete(id)

            return res.status(200).json({ message: "Student deleted successfully" });
        } catch (error) {
            return res.status(500).json({ message: "Server Error" });
        }
    }

    static async updateStudent(req, res) {
        try {
            //joi validation
            const { error } = updateStudentValidation.validate(req.body)
            if (error) {
                return res.status(400).json({ message: error.details[0].message })
            }

            const { id } = req.params
            //find student
            const student = await Student.findById(id)
            //  console.log(student)
            if (!student) {
                return res.status(400).json({ message: "student not found" })
            }
            // console.log(student.user)
            // find linked user
            const user = await User.findById(student.user)
            // console.log(user)
            if (!user) {
                return res.status(400).json({ message: "User not found" })
            }

            const { name, email, password, classId, year } = req.body
            if (name) user.name = name
            // email update with duplicate check
            if (email && email !== user.email) {
                const existEmail = await User.findOne({ email })
                if (existEmail) {
                    return res.status(400).json({ message: "Email Already Exist" })
                }
                user.email = email
            }

            // password update
            if (password) {
                user.password = await bcrypt.hash(password, 10)
            }
            await user.save()

            //update student field
            if (classId) student.class = classId

            if (year) student.year = year

            await student.save()

            res.status(200).json({ message: "Student Updated Successfully", student })

        } catch (error) {
            console.log(error)
            res.status(500).json({ message: "Server Error" })
        }
    }





}
module.exports = StudentController