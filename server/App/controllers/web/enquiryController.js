const enquiryModel = require("../../models/enquiry.model");

let enquiryInsert=(req,res)=>{
    let {name,email,phone,message}=req.body;
    let enquiry= new enquiryModel({
        name,
        email,
        phone,
        message
    });
    enquiry.save().then(()=>{
        res.send("Data Saved");
    }).catch((err)=>{
        res.send (err);
    })
}

let enquiryList = async (req,res)=>{
    let enquiry = await enquiryModel.find();
    res.send({status:1, enquiryList:enquiry});

}


let enquiryDelete = async (req,res)=>{
    let enId = req.params.id;
    let enquiry=await enquiryModel.deleteOne({_id:enId});
    res.send({status:1,message:"Enquiry deleted successfully"});
}

let editEnquiry = async (req,res)=>{
    let enId = req.params.id;
    let enquiry=await enquiryModel.findOne({_id:enId});
    res.send({status:1,enquiry});
}

let updateRow = async(req,res)=>{
    let enId = req.params.id;
    let {name,email,phone,message} = req.body;
    let updateObj={
        name,
        email,
        phone,
        message
    };
    let updateRes = await enquiryModel.updateOne({_id:enId},updateObj)
    res.send({status:1,message:"Enquiry Updated Successfully",updateRes})
}
module.exports ={enquiryInsert,enquiryList,enquiryDelete,editEnquiry,updateRow};