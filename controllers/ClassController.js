const Class = require("../models/class")
const { addClassValidation, updateClassValidation } = require("../validation/classValidation")

class classController {

    static async addClass(req, res) {
        try {
            const { error } = addClassValidation.validate(req.body)
            if (error) {
                return res.status(400).json({ message: error.details[0].message })
            }

            const { course, semester } = req.body

            const existClass = await Class.findOne({ course, semester })
            if (existClass) {
                return res.status(400).json({ message: "Class Already Exist" })
            }

            const newclass = await Class.create({ course, semester })
            res.status(201).json({ message: "Class Added Successfully", class: newclass })

        } catch (error) {
            return res.status(500).json({ message: "Server Error" })
        }
    }

    static async getAllClasses(req, res) {
        try {
            const classes = await Class.find().sort({ course: 1, semester: 1 })
            res.status(200).json(classes)
        } catch (error) {
            res.status(500).json({ message: "Server Error" })
        }
    }

    static async getClassById(req, res) {
        try {
            const classData = await Class.findById(req.params.id)
            if (!classData) {
                return res.status(404).json({ message: "class not found" })
            }
            res.status(200).json(classData)
        } catch (error) {
            res.status(500).json({ message: "Server Error" })
        }
    }

    static async deleteById(req, res) {
        try {
            const deleteClass = await Class.findById(req.params.id)
            if (!deleteClass) res.status(404).json({ message: "Class Not Found" })
            await Class.findByIdAndDelete(req.params.id)
            res.status(200).json({ message: "Class Deleted Successfully" })
        } catch (error) {
            res.status(500).json({ message: "server Error" })
        }
    }

    static async updateClass(req, res) {
        try {
            const { error } = updateClassValidation.validate(req.body)
            if (error) {
                return res.status(400).json({ message: error.details[0].message })
            }

            const { course, semester } = req.body
            const classData = await Class.findById(req.params.id)
            if (!classData) {
                return res.status(404).json({ message: "class Not Found" })
            }

            if (course) classData.course = course
            if (semester) classData.semester = semester

            await classData.save()
            res.status(200).json({ message: "Class Updated Successfully", class: classData })
        } catch (error) {
            return res.status(500).json({ message: "server error" })
        }
    }


}
module.exports = classController