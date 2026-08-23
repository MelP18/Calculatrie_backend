const jwt = require('jsonwebtoken')
require('dotenv').config()

const getAuthenticatedUser = (req) => {
    const authHeader = req.headers['authorization']
    const token = authHeader && authHeader.split(' ')[1]
    if (!token) {
        return null
    }
    try {
        return jwt.verify(token, process.env.ACCESS_TOKEN_SECRET, { noTimestamp: true })
    } catch (err) {
        return null
    }
}

module.exports = getAuthenticatedUser