const errorHandler = (err, req, res, next) => {
    console.error("Error:", err.message);

    if (
        err.code === "ServiceUnavailable" ||
        err.code === "SessionExpired" ||
        err.message?.toLowerCase().includes("connection")
    ) {
        return res.status(503).json({
            success: false,
            message: "Database service is currently unavailable"
        });
    }

    res.status(500).json({
        success: false,
        message: "Something went wrong while processing the request"
    });
};

module.exports = errorHandler;