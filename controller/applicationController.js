const applications = require("../model/ApplicationModel")


exports.addApplicationController = async (req, res) => {

    const { jobTitle, fullname, qualification, email, phone, coverletter } = req.body;

    // if (!req.file) {
    //     console.log("no image added");
    //     res.status(402).json("image error")
    // }
    const resume = req.file.filename

    // console.log(jobTitle, fullname, qualification, email, phone, coverletter, resume);

    try {
        const existingApplication = await applications.findOne({ jobTitle, email })
        if (existingApplication) {
            res.status(401)("Job Already Applied")
        } else {
            console.log("hai");


            const newApplication = new applications({
                jobTitle, fullname, qualification, email, phone, coverletter, resume
            })
            await newApplication.save()
            res.status(200).json(newApplication)
        }
    } catch (error) {
        res.status(500).json(error)
    }
}

exports.getAllJobApplicationController = async (req, res) => {
    try {
        const AllApplication = await applications.find()
        res.status(200).json(AllApplication)

    } catch (error) {
        res.status(500).json(error)
    }
}