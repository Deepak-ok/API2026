const express = require('express')
const AuthController = require('../controllers/AuthController')
const authMiddleware = require('../middleware/authMiddleware')
const StudentController = require('../controllers/StudentController')
const classController = require('../controllers/ClassController')
const SubjectController = require('../controllers/SubjectController')
const ResultController = require('../controllers/ResultController')

const route = express.Router()

route.post('/register', AuthController.register)
route.post('/login', AuthController.login)
route.post('/logout', AuthController.logout)
route.post('/changePassword', authMiddleware, AuthController.changePassword)
route.get('/profile',authMiddleware,AuthController.profile)

//Student route
route.post('/addStudent', authMiddleware, StudentController.addStudent)
route.get("/getAllStudents", authMiddleware, StudentController.getAllStudents)
route.get('/getStudentById/:id', authMiddleware, StudentController.getStudentById)
route.delete('/deleteStudentByID/:id', authMiddleware, StudentController.deleteById)
route.put('/updateStudentById/:id', authMiddleware, StudentController.updateStudent)

//Class Controller
route.post('/addClass', authMiddleware, classController.addClass)
route.get('/getAllClasses', authMiddleware, classController.getAllClasses)
route.get('/getClassById/:id', authMiddleware, classController.getClassById)
route.delete('/deletebyId/:id', authMiddleware, classController.deleteById)
route.put('/updateClassbyId/:id', authMiddleware, classController.updateClass)

// admin only add Subject Controller
route.post("/add-subjects",authMiddleware,SubjectController.addSubject)
route.get("/ViewAllSubjects",authMiddleware,SubjectController.getAllSubjects)
route.get("/subjects/:id",authMiddleware,SubjectController.getSubjectById)
route.put('/UpdateSubject/:id',authMiddleware,SubjectController.updateSubject)
route.delete("/deleteSubject/:id",authMiddleware,SubjectController.deleteSubject)
route.get("/subjects/class/:classId",authMiddleware,SubjectController.getSubjectByClass)

//result route
//result add
route.post("/admin/result/bulk",authMiddleware,ResultController.addBulkResult);
route.get("/admin/all/result",authMiddleware,ResultController.allResult);
route.get("/my-result", authMiddleware, ResultController.getMyResult);


module.exports = route