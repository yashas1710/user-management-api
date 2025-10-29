export const validateSchema = (schema) => {
  return (req, res, next) => {
    console.log("Incoming req.body:", req.body); // debug line
    const { error, value } = schema.validate(req.body, { abortEarly: false, stripUnknown: true });
    if (error) {
      console.log("Joi validation error:", error.details);
      return res.status(400).json({
        status: "fail",
        message: error.details[0].message,
        details: error.details
      });
    }
    req.body = value; //using clean values
    next();
  };
};
