import { Router } from 'express';
import auth from '../middleware/auth.js'
import upload from '../middleware/multer.js';
import {
    loginUserController,
    logoutUserController,
    registerUserController,
    uploadUserAvatar,
    verifyEmailController,
    updateUserDetails,
    forgotPassword,
    verifyforgotPasswordOtp,
    resetPassword,
    refreshTokencontroller,
    userDetails
} from '../controllers/userController.js';

const userRouter = Router();

userRouter.post('/register', registerUserController);
userRouter.post('/verify_email', verifyEmailController)
userRouter.post('/login', loginUserController)
userRouter.get('/logout', auth, logoutUserController)
userRouter.put('/upload-avatar', auth, upload.single('avatar'), uploadUserAvatar)
userRouter.put('/update-user', auth, updateUserDetails)
userRouter.put('/forgot-password', forgotPassword)
userRouter.put('/verify-forgot-password-otp', verifyforgotPasswordOtp)
userRouter.put('/reset-password', resetPassword)
userRouter.post('/refresh-token', refreshTokencontroller)
userRouter.get('/user-details', auth, userDetails)
export default userRouter;