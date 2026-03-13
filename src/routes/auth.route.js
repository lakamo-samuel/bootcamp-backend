import { Router } from "express";
import { changeCurrentPassword, forgotPassword, getCurrentUser, login, logoutUser, refreshAccessToken, register, resendEmailVerification, resetForgetPassword, verifyEmail } from "../controllers/auth.conntroller.js";
import { validate } from "../middlewares/validator.middleware.js";
import { userRegisterValidation,userLoginValidator, userResetForgetPasswordValidator, userForgetPasswordValidator, userChangeCurrentPasswordValidator } from "../validators/index.js";
import { verifyJWT } from "../middlewares/auth.middleware.js";


const router = Router();
//unsecured routes
router.post("/register", userRegisterValidation(), validate, register);
router.post("/login", userLoginValidator(), validate, login);
 router.post("/verify-email/:verificationToken", verifyEmail);
router.post("/refresh-token", refreshAccessToken);
router.post("/forget-password",userForgetPasswordValidator(), validate, forgotPassword);

router.post("/reset-forget-password/:resetToken", userResetForgetPasswordValidator(), validate, resetForgetPassword);

//secure route
router.post("/current-user", verifyJWT, getCurrentUser);

router.post("/change-password", verifyJWT, userChangeCurrentPasswordValidator(), validate, changeCurrentPassword);
router.post("/resend-verification-email", verifyJWT, resendEmailVerification);
router.post("/logout", verifyJWT, logoutUser);
export default router;