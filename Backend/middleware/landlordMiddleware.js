const landlord = (req, res, next) => {
    if (req.user.role !== "landlord"){
        return res.status(403).json({
            message : "Only landlord can access this route"
        })
    }
    next()
}

module.exports = {landlord}