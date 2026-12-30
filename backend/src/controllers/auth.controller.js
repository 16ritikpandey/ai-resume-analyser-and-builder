const userModel = require("../models/user.model")
const bcrypt = require("bcryptjs")
const jwt = require("jsonwebtoken")
const tokenBlacklistModel = require("../models/blacklist.model")

const isProduction = process.env.NODE_ENV === "production"
const cookieOptions = {
    httpOnly: true,
    secure: isProduction,
    sameSite: isProduction ? "none" : "lax"
}

// Only plain strings may reach a query, so { "$ne": null } can't be used as an email
const isFilledString = (value) => typeof value === "string" && value.length > 0

/**
 * @name registerUserController
 * @desc Register a new user
 * @access Public
 */
async function registerUserController(req, res) {
    const { username, email, password } = req.body

    if (![ username, email, password ].every(isFilledString)) {
        return res.status(400).json({
            message: "Please provide all required fields"
        })
    }

    const isUserAlreadyExist = await userModel.findOne({
        $or: [{ username }, { email }]
    })

    if (isUserAlreadyExist) {
        return res.status(400).json({
            message: "User already exists"
        })
    }

    const hash = await bcrypt.hash(password, 10)

    const user = await userModel.create({
        username,
        email,
        password: hash
    })

    const token = jwt.sign(
        { id: user._id, username: user.username },
        process.env.JWT_SECRET,
        { expiresIn: "1d" }
    )

    res.cookie("token", token, cookieOptions)

    res.status(201).json({
        message: "User registered successfully",
        user: {
            id: user._id,
            username: user.username,
            email: user.email
        }
    })
}

/**
 * @name loginUserController
 * @desc Login a user
 * @access Public
 */
async function loginUserController(req, res) {
    const { email, password } = req.body

    if (![ email, password ].every(isFilledString)) {
        return res.status(400).json({
            message: "Invalid credentials"
        })
    }

    const user = await userModel.findOne({ email })

    if (!user) {
        return res.status(400).json({
            message: "Invalid credentials"
        })
    }

    const isPasswordValid = await bcrypt.compare(password, user.password)

    if (!isPasswordValid) {
        return res.status(400).json({
            message: "Invalid credentials"
        })
    }

    const token = jwt.sign(
        { id: user._id, username: user.username },
        process.env.JWT_SECRET,
        { expiresIn: "1d" }
    )

    res.cookie("token", token, cookieOptions)

    res.status(200).json({
        message: "User logged in successfully",
        user: {
            id: user._id,
            username: user.username,
            email: user.email
        }
    })
}
async function logoutUserController(req, res) {
    const token = req.cookies.token

    if (token) {
        await tokenBlacklistModel.create({ token })
        
    }
    res.clearCookie("token", cookieOptions)
    res.status(200).json({
        message: "User logged out successfully"
    })
}
/**
 * @name logoutUserController
 * @desc clear token from user cookies and add token to blacklist
 * @access Public
 */
async function getMeController(req, res) {
    const user= await userModel.findById(req.user.id)
    res.status(200).json({
        message: "User information retrieved successfully",
        user: {
            id: user._id,
            username: user.username,
            email: user.email
        }
    })
}
module.exports = {
    registerUserController,
    loginUserController,
    logoutUserController,
    getMeController
}
