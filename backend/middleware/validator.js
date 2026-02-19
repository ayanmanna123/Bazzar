import { validationResult } from "express-validator"

const validator = (req, res, next) => {
    const result = validationResult(req);
    if (result.isEmpty())
        return next();
    const errors = result.array();
    res.status(400).json({
        message: errors[0].msg,
        errors: errors
    });
}

export default validator;