import userModel from '../models/userModel.js'
import jwt from 'jsonwebtoken'
import bcrypt from 'bcryptjs'
import sendEmail from '../config/sendEmail.js'
import verifyEmailTemplate from '../util/verifyEmailTemplate.js'
import dotenv from 'dotenv'
import generateAccessToken from '../util/generateAccessToken.js'
import generateRefreshToken from '../util/generateRefreshToken.js'
import uploadImageClodinary from '../util/uploadImageClodinary.js'
import generateOtp from '../util/generateOtp.js'
import forgotPasswordTemplate from '../util/forgotPasswordTemplate.js'
dotenv.config()


// registration
export async function registerUserController(req, res) {
    try {
        const { name, email, password } = req.body

        if (!name || !email || !password) {
            return res.status(400).json({
                message: 'fill the required fields',
                error: true,
                success: false
            })
        }
        //check if user exists
        const user = await userModel.findOne({ email })

        if (user) {
            return res.json({
                message: 'already register email',
                error: true,
                success: false
            })
        }

        //hash password
        const salt = await bcrypt.genSalt(10)
        const hashPassword = await bcrypt.hash(password, salt)

        // register user
        const payload = {
            name,
            email,
            password: hashPassword
        }
        const newUser = new userModel(payload)
        const save = await newUser.save()

        const verifyEmailUrl = `${process.env.FRONTEND_URL}/verify-email?code=${save?._id}`

        const verifyEmail = await sendEmail({
            sendTo: email,
            subject: 'Verify email from Minimart',
            html: verifyEmailTemplate({
                name,
                url: verifyEmailUrl,
            })
        })

        return res.status(201).json({
            message: 'User register successfully',
            error: false,
            success: true,
            data: save
        })

    } catch (error) {
        return res.status(500).json({
            message: error.message || error,
            error: true,
            success: false
        })
    }
}

//Email verification 
export async function verifyEmailController(req, res) {
    try {
        const { code } = req.body
        const user = await userModel.findOne({ _id: code })

        if (!user) {
            return res.status(201).json({
                message: 'Invalid code',
                error: true,
                success: false
            })
        }

        // update the verification field
        const updateUser = await userModel.updateOne({ _id: code }, {
            verify_email: true
        })

        return res.json({
            message: 'Verify email done ',
            error: false,
            success: true,

        })


    } catch (error) {
        return res.status(500).json({
            message: error.message || error,
            error: true,
            success: true
        })
    }
}

//login
export async function loginUserController(req, res) {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                message: 'Fill the required fields',
                error: true,
                success: false
            });
        }

        // Check if user exists
        const user = await userModel.findOne({ email });
        if (!user) {
            return res.status(401).json({
                message: 'User not registered',
                error: true,
                success: false
            });
        }

        // Ensure account is active
        if (user.status !== 'Active') {
            return res.status(403).json({
                message: 'Contact Admin for activation',
                error: true,
                success: false
            });
        }

        // Validate password
        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            return res.status(401).json({
                message: 'Invalid password',
                error: true,
                success: false
            });
        }

        // Generate tokens
        const accessToken = await generateAccessToken(user._id);
        const refreshToken = await generateRefreshToken(user._id);

        if (!accessToken || !refreshToken) {
            return res.status(500).json({
                message: 'Error generating tokens',
                error: true,
                success: false
            });
        }

        const updateUser = await userModel.findByIdAndUpdate(user?._id,{
            last_login_date : new Date()
        })

        // Set cookies
        const cookiesOption = {
            httpOnly: true,
            secure: true,
            sameSite: 'none'
        };
        res.cookie('accessToken', accessToken, cookiesOption);
        res.cookie('refreshToken', refreshToken, cookiesOption);

        // Login success response
        return res.json({
            message: 'Login successfully',
            error: false,
            success: true,
            data: { accessToken, refreshToken }
        });

    } catch (error) {
        return res.status(500).json({
            message: error.message || 'Internal Server Error',
            error: true,
            success: false
        });
    }
}

//logout
export async function logoutUserController(req, res) {
    try {

        const userid = req.userId  // middleware

        const cookiesOption = {
            httpOnly: true,
            secure: true,
            sameSite: 'none'
        };
        res.clearCookie('accessToken', cookiesOption);
        res.clearCookie('refreshToken', cookiesOption);

        const removeRefreshToken = await userModel.findByIdAndUpdate(
            userid,
            {
                refresh_token: ''
            }
        )

        return res.json({
            message: 'Logout successfully',
            error: false,
            success: true,
        });

    } catch (error) {
        return res.status(500).json({
            message: error.message || 'Internal Server Error',
            error: true,
            success: false
        });
    }
}

//upload user avatar
export async function uploadUserAvatar(req, res) {
    try {
        const userId = req.userId //auth middleware
        const image = req.file //multer middleware

        const upload = await uploadImageClodinary(image)

        const updateUSer = await userModel.findByIdAndUpdate(userId, {
            avatar: upload.url
        })

        return res.json({
            message: 'upload profile',
            error: false,
            success:true,
            data: {
                _id: userId,
                avatar: upload.url
            }
        })

    } catch (error) {
        return res.status(500).json({
            message: error.message || 'Internal Server Error',
            error: true,
            success: false
        });
    }

}

//update user details
export async function updateUserDetails(req, res) {
    try {
        const userId = req.userId //auth middleware
        const { name, email, password, mobile } = req.body

        let hashPassword = ''
        if (password) {
            const salt = await bcrypt.genSalt(10)
            hashPassword = await bcrypt.hash(password, salt)
        }

        const updateUSer = await userModel.updateOne({ _id: userId }, {
            ...(name && { name: name }),
            ...(email && { email: email }),
            ...(mobile && { mobile: mobile }),
            ...(password && { password: hashPassword }),
        })

        return res.json({
            message: 'Updated successfully',
            error: false,
            success: true,
            data: updateUSer
        });

    } catch (error) {
        return res.status(500).json({
            message: error.message || 'Internal Server Error',
            error: true,
            success: false
        });
    }

}

//forgot password
export async function forgotPassword(req, res) {
    try {
        const { email } = req.body;

        const user = await userModel.findOne({ email })

        if (!user) {
            return res.status(400).json({
                message: 'Email not available',
                error: true,
                success: false
            });
        }

        const otp = generateOtp()
        const expireTime = new Date(Date.now() + 5 * 60 * 1000); // 5 minutes from now

        const update = await userModel.findByIdAndUpdate(user._id, {
            forgot_password_otp: otp,
            forgot_password_expiry: new Date(expireTime).toISOString()
        })

        await sendEmail({
            sendTo: email,
            subject: 'Forgot password from Minimart',
            html: forgotPasswordTemplate({
                name: user.name,
                otp: otp
            })
        })
        return res.json({
            message: 'check your email',
            error: false,
            success: true
        });


    } catch (error) {
        return res.status(500).json({
            message: error.message || 'Internal Server Error',
            error: true,
            success: false
        });
    }
}

//verify forgot password otp
export async function verifyforgotPasswordOtp(req, res) {
    try {
        const { email, otp } = req.body

        if (!email || !otp) {
            return res.status(400).json({
                message: 'Provide required fields email, otp',
                error: true,
                success: false
            });
        }

        const user = await userModel.findOne({ email })

        if (!user) {
            return res.status(400).json({
                message: 'Email not available',
                error: true,
                success: false
            });
        }

        const currentTime = new Date().toISOString()

        if (user.forgot_password_expiry < currentTime) {
            return res.status(400).json({
                message: 'OTP is expired',
                error: true,
                success: false
            });
        }

        if (otp !== user.forgot_password_otp) {
            return res.status(400).json({
                message: 'Invalid OTP',
                error: true,
                success: false
            });
        }

        const updateUser = await userModel.findByIdAndUpdate(user?._id,{
            forgot_password_otp : '',
            forgot_password_expiry: ''
        })

        return res.json({
            message: 'verify OTP successfully',
            error: false,
            success: true
        });

    } catch (error) {
        return res.status(500).json({
            message: error.message || 'Internal Server Error',
            error: true,
            success: false
        });
    }
}

//reset the password otp
export async function resetPassword(req, res) {
    try {
        const { email, newPassword, confirmPassword } = req.body

        if (!email || !newPassword || !confirmPassword) {
            return res.status(400).json({
                message: 'Provide required fields email, newPassword, confirmPassword',
                error: true,
                success: false
            });
        }
        const user = await userModel.findOne({ email })

        if (!user) {
            return res.status(400).json({
                message: 'Email not available',
                error: true,
                success: false
            });
        }

        if (newPassword !== confirmPassword) {
            return res.status(400).json({
                message: 'Newpassword and Confirmpassword must be same',
                error: true,
                success: false
            });
        }

        const salt = await bcrypt.genSalt(10)
        const hashPassword = await bcrypt.hash(newPassword, salt)


        const update = await userModel.findOneAndUpdate(user._id, {
            password: hashPassword
        })

        return res.json({
            message: 'password updated successfully',
            error: false,
            success: true
        });

    } catch (error) {
        return res.status(500).json({
            message: error.message || 'Internal Server Error',
            error: true,
            success: false
        });
    }
}

//refresh token controller
export async function refreshTokencontroller(req, res) {
    try {
        const refreshToken = req.cookies.refreshToken || req?.headers?.authorization?.split(' ')[1]
        if (!refreshToken) {
            return res.status(401).json({
                message: 'invalid Token',
                error: true,
                success: false
            });
        }

        const verifyToken = await jwt.verify(refreshToken,
            process.env.SECRET_KEY_REFRESH_TOKEN
        )

        if (!verifyToken) {
            return res.status(401).json({
                message: 'token is expired',
                error: true,
                success: false
            });
        }

        const userId = verifyToken?._id

        const newAccessToken = await generateAccessToken(userId)

        const cookiesOption = {
            httpOnly: true,
            secure: true,
            sameSite: 'none'
        };
        res.cookie('accessToken', newAccessToken, cookiesOption);

        return res.json({
            message: 'New access token generated',
            error: false,
            success: true,
            data: {
                accessToken: newAccessToken
            }
        });

    } catch (error) {
        return res.status(500).json({
            message: error.message || 'Internal Server Error',
            error: true,
            success: false
        });
    }
}

//Get login user details
export async function userDetails(req, res) {
    try {
       const userId = req.userId
      
       const user = await userModel.findById(userId).select('-password -refresh_token')

         return res.json({
            message: 'User details',
            data:user,
            error: false,
            success: true
        });
    } catch (error) {
         return res.status(500).json({
            message: error.message || 'Internal Server Error',
            error: true,
            success: false
        });
    }
}

export default {
    registerUserController,
    verifyEmailController,
    loginUserController,
    logoutUserController,
    uploadUserAvatar,
    updateUserDetails,
    forgotPassword,
    verifyforgotPasswordOtp,
    refreshTokencontroller,
    userDetails
}