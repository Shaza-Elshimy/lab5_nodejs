import Joi from "joi";

export const commentValidation = Joi.object({
    content: Joi.string().min(1).max(500).required().messages({
        "string.empty": "comment content is required",
        "string.min": "comment must be at least 1 character",
        "string.max": "comment must be at most 500 characters",
        "any.required": "comment content is required"
    }),
    post: Joi.string().required().messages({
        "string.empty": "post id is required",
        "any.required": "post id is required"
    })
});