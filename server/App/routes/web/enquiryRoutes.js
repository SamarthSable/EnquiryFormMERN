let express = require('express');
const { enquiryInsert, enquiryList, enquiryDelete, editEnquiry, updateRow } = require('../../controllers/web/enquiryController');

let enquiryRouter = express.Router();

enquiryRouter.post("/insert",enquiryInsert)

enquiryRouter.get("/view",enquiryList)
enquiryRouter.delete("/delete/:id",enquiryDelete)
enquiryRouter.get("/edit/:id",editEnquiry)
enquiryRouter.put("/update/:id",updateRow)
module.exports=enquiryRouter;