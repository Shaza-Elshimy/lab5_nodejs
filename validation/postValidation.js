import Joi from "joi";

export const postValidation = Joi.object({
    title: Joi.string().min(3).max(100).required().messages({
        "string.empty": "title is required",
        "string.min": "title must be at least 3 characters",
        "string.max": "title must be at most 100 characters",
        "any.required": "title is required"
    }),
    content: Joi.string().min(5).required().messages({
        "string.empty": "content is required",
        "string.min": "content must be at least 5 characters",
        "any.required": "content is required"
    })
});