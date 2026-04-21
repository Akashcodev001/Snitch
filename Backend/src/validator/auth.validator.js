import {body,validationResult} from "express-validator";


function validateRequest(req,res,next){
    const errors=validationResult(req);
    if(!errors.isEmpty()){
        return res.status(400).json({errors:errors.array()});
    }
    next();
}


export const validRegisterUser=[
    body("email")
    .trim()
    .normalizeEmail()
    .isEmail().withMessage("Invalid email address"),
    body("contact")
    .trim()
    .notEmpty().withMessage("Contact number is required")
    .customSanitizer((value) => {
        const digitsOnly = String(value ?? "").replace(/\D/g, "");
        return digitsOnly.length === 11 && digitsOnly.startsWith("1")
            ? digitsOnly.slice(1)
            : digitsOnly;
    })
    .isLength({min:10,max:10}).withMessage("Contact number must be 10 digits")
    .matches(/^[0-9]+$/).withMessage("Contact number must contain only digits"),
    body("password")
    .notEmpty().withMessage("Password is required")
    .isLength({min:6}).withMessage("Password must be at least 6 characters long"),
    body("fullname")
    .trim()
    .notEmpty().withMessage("Full name is required")
    .isLength({min:3}).withMessage("Full name must be at least 3 characters long"),
    body("isSeller")
    .optional()
    .isBoolean().withMessage("isSeller must be a boolean value")
    .toBoolean(),

    validateRequest
]

export const validLoginUser=[
    body("email")
    .isEmail().withMessage("Invalid email format"),
    body("password")
    .notEmpty().withMessage("Password is required"),
    validateRequest

]
