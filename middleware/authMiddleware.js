const jwt = require('jsonwebtoken')

const authMiddleware = (req, res, next) => {
    try {
        const token = req.cookies.token
        // console.log('auth token:', token)
        if (!token) {
            return res.status(401).json({ message: "Unauthorised" })
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET)
        req.user = decoded

        next()
    } catch (error) {
        return res.status(401).json({ message: "Invalid Token" })
    }

}

module.exports = authMiddleware