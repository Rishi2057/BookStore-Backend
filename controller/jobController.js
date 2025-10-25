const jobs = require('../model/jobModel')

exports.addJobController = async (req, res) => {

    const { jobTitle, jobLocation, jobType, salary, qualification, experience, description } = req.body

    try {
        const existingUser = await jobs.findOne({ jobTitle, jobLocation })
        if (existingUser) {
            res.status(401).json(`Job Already Added`)
        } else {
            const newJob = new jobs({
                jobTitle, jobLocation, jobType, salary, qualification, experience, description
            })
            await newJob.save()
            res.status(200).json(newJob)
        }
    } catch (error) {
        res.status(500).json(error)
    }
}


// get all jobs
exports.getAllJobsController = async (req, res) => {
    const { search } = req.query
    console.log(search);

    try {
        const alljobs = await jobs.find({
            jobTitle: {
                $regex: search, $options: "i"
            }
        })

        res.status(200).json(alljobs)
    } catch (error) {
        res.status(500).json(error)
    }
}

// delete job controller
exports.deleteAJobController = async (req, res) => {
    const { id } = req.params
    try {
        await jobs.findByIdAndDelete({ _id: id })
        res.status(200).json("Job Deleted")
    } catch (error) {
        res.status(500).json(error)
    }
}

