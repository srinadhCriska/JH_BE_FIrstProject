const express =require("express");
const cors=require("cors");


const app=express()

// CONTROLLERS
const { getNotesListController } = require("./controller/getData.controller");
const { newNotesDataController } = require("./controller/addNewData.controller");


// VALIDATIONS
const { updateDataValidation} = require("./validation/validation");

// IN-BUILT MIDDLEWARE 
app.use(express.json())
app.use(cors({
      origin:"http://localhost:5173"
}))

// STARTING SERVER ON PORT NUMBER 3003
app.listen(3003,()=>{
      console.log("Server started running at port number 3003")
})

// GET NOTES API CALL
app.get("/",getNotesListController);

// ADD NEW NOTES API CALL
app.post("/generateOtp",updateDataValidation,newNotesDataController)

