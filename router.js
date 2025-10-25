// import express
const express = require("express")

// const { registerController } = require("./controller/userController")

const userController = require("./controller/userController")
const { addBookController, homeBookController, getAllBookController, getABookCOntroller, getAllUserAddedBookController, getAllUserBroughtBookController, deleteABookController, getAllBooksAdminController, approveBookController, paymentController } = require("./controller/bookController")
const jwtmiddleware = require("./middleware/jwtMiddleware")
const multerConfig = require("./middleware/multerMiddleware")
const { addJobController, getAllJobsController, deleteAJobController } = require("./controller/jobController")
const { addApplicationController, getAllJobApplicationController } = require("./controller/applicationController")
const pdfmulterConfig = require("./middleware/pdfMulterMiddleware")
const adminjwtMiddleware = require("./middleware/adminJwtMiddleware")




// instance
const routes = new express.Router()

// path to register a user 
routes.post("/register",userController.registerController)
// routes.post("/register",registerController)

// login
routes.post("/login",userController.loginController)

// google auth login
routes.post("/google-auth",userController.googleLoginController)

// ------------------USER------------------------------

routes.post("/add-book",jwtmiddleware,multerConfig.array("uploadImages",3),addBookController)

// get home books
routes.get("/home-books",homeBookController)

// get Allusers books
routes.get("/all-user-books",jwtmiddleware ,getAllBookController)

// get a specificbook
routes.get("/view-book/:id",getABookCOntroller)

// path to get all user added book
routes.get("/all-user-added-books",jwtmiddleware,getAllUserAddedBookController)

// path to get brought by Books
routes.get("/all-user-brought-books",jwtmiddleware ,getAllUserBroughtBookController)

// delete a book
routes.delete("/delete-book/:id",deleteABookController)

// apply job path
routes.post("/add-applications",jwtmiddleware,pdfmulterConfig.single("resume"),addApplicationController)

// payment
routes.put("/make-payment",jwtmiddleware,paymentController)

// ------------------------------------admin-side-------------------------------------------
// get all books
routes.get("/all-books",getAllBooksAdminController)

// approve books
routes.put("/approved-books/:id",approveBookController)

// all users
routes.get("/all-users",userController.getAllUserController)

// add jobs
routes.post("/add-job",adminjwtMiddleware,addJobController)

//get all jobs
routes.get("/all-jobs",getAllJobsController)

// delete a job
routes.delete("/delete-job/:id",deleteAJobController)

// get all applications
routes.get("/all-applications",getAllJobApplicationController)

// update profile
routes.put("/edit-profile",jwtmiddleware,multerConfig.single("profile"),userController.updateProfileController)

// export
module.exports = routes