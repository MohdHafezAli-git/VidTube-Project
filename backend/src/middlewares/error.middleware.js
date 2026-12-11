// this middleware hepls to pass the error message to frontend in the JSON format

const errorHandler = (err, req, res, next) => {
    const statusCode = err.statusCode || 500;

    res.status(statusCode).json({
        success: false,
        message: err.message || "Internal server error"
    })
}

export { errorHandler }