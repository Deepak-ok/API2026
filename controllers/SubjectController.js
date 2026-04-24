const Class = require("../models/class")
const Subject = require("../models/Subject")
const { addSubjectValidation, updateSubjectValidation } = require("../validation/subjectValidation")


class SubjectController {

    static addSubject = async (req, res) => {
        try {
            // console.log(req.body)
            //joi validation
            const { error } = addSubjectValidation.validate(req.body)
            if (error)
                return res.status(400).json({ message: error.details[0].message })

            const { classId, name, code, maxMarks } = req.body
            //  console.log(req.body)

            //check class existe
            const classData = await Class.findById(classId)
            if (!classData)
                return res.status(404).json({ message: "Class Not Found" })

            //create Subject
            const subject = await Subject.create({
                class: classId,
                name,
                code,
                maxMarks
            })

            res.status(201).json({ message: "Subject Added Successfully", subject })

        } catch (error) {
            if (error.code === 11000) {
                return res.status(400).json({ message: "Duplicate Subject Code in Same Class" })
            }
            console.log(error)
            res.status(500).json({ message: "Server Error" })
        }
    }

    static getAllSubjects = async (req, res) => {
        try {
            const subjects = await Subject.find().populate("class", "course semester")
            
            res.status(200).json(subjects)
        } catch (error) {
            res.status(500).json({ message: "Saerver error" })
        }
    }

    static getSubjectById = async (req, res) => {
        try {
            const { id } = req.params
            const subject = await Subject.findById(id).populate("class", "course semester")
            if (!subject)
                return res.status(404).json({ message: "Subject Not Found" })

            res.status(200).json(subject)

        } catch (error) {
            res.status(500).json({ message: "Server Error" })
        }
    }

    static updateSubject = async (req, res) => {
        try {
            //joi validation
            const { error } = updateSubjectValidation.validate(req.body)

            if (error)
                return res.status(400).json9({ message: error.details[0].message })

            const { id } = req.params
            const { name, code, maxMarks } = req.body

            //find subjects
            const subject = await Subject.findById(id)
            if (!subject)
                return res.status(404).json({ message: "Subject Not Found" })

            //update Fields
            if (name) subject.name = name
            if (code) subject.code = code
            if (maxMarks) subject.maxMarks = maxMarks

            await subject.save()

            res.status(200).json({ message: "Subject Updated Successfullly", subject })

        } catch (error) {
            if (error.code === 11000) {
                return res.status(400).json({ message: "Duplicate Subject Code in Same Class" })
            }
            console.log(error)
            return res.status(500).json({ message: "server Error" })
        }
    }

    static deleteSubject = async (req, res) => {
        try {
            const { id } = req.params

            const subject = await Subject.findById(id)
            if (!subject)
                return res.status(404).json({ message: "Subject Not Found" })

            await Subject.findByIdAndDelete(id)
            return res.status(200).json({ message: "Subject Deleted Successfully" })
        } catch (error) {
            res.status(500).json({ message: "server Error" })
        }
    }

    static getSubjectByClass = async (req, res) => {
        try {
            console.log("Params:", req.params);
            console.log("Query:", req.query);
            console.log("Body:", req.body);
            const { classId } = req.params
            const subjects = await Subject.find({ class: classId })
            res.status(200).json(subjects)
        } catch (error) {
            res.status(500).json({ message: "Server Error" })
        }
    }

}

module.exports = SubjectController