import React, { useEffect, useState } from "react";
import { Button, Checkbox, Label, Textarea, TextInput } from "flowbite-react";
import { ToastContainer, toast } from "react-toastify";
import EnquiryList from "./enquiry/EnquiryList";
import axios from "axios";

function Enquiry() {
  let [enquiryList ,setEnquiryList] = useState([])
  let [formData,setFormData] = useState({
    name:'',
    email:'',
    phone:'',
    message:''
  })


  let saveEnquiry = (e) => {
    e.preventDefault();
    // let formData = {
    //   name: e.target.name.value,
    //   email: e.target.email.value,
    //   phone: e.target.phone.value,
    //   message: e.target.message.value,
    // };

if(formData._id){
  //update
  axios.put(`http://localhost:8000/api/website/enquiry/update/${formData._id}`,formData)
  .then((res)=>{
    console.log(res.data)
    toast.success('Enquiry Updates Successfully')
            setFormData({
          name:'',
          email:'',
          phone:'',
          message:'',
          id:''
        })
        getAllenquiry()
  })

}else{
      axios
      .post(`http://localhost:8000/api/website/enquiry/insert`, formData)
      .then((res) => {
        console.log(res.data);
        toast.success("Enquiry Saved Succesfully");
        setFormData({
          name:'',
          email:'',
          phone:'',
          message:'',
          id:''
        })
      });
  };

}



  let getAllenquiry = ()=>{
    axios.get(`http://localhost:8000/api/website/enquiry/view`)
    .then((res)=>{
      return res.data;
    })
    .then((finalData)=>{
      if(finalData.status){
        setEnquiryList(finalData.enquiryList)
      }
    })
  }


    let getValue=(e)=>{
      let inputName = e.target.name
      let inputValue = e.target.value;
      let oldData ={...formData}
      
      oldData[inputName]=inputValue;
      setFormData(oldData);

    }

    useEffect(()=>{
      getAllenquiry()
    },[])

  return (
    <div>
      <ToastContainer />
      <h1 className="text-[40px] text-center py-6 font-bold">User Enquiry</h1>
      <div className="grid grid-cols-[30%_auto] gap-10">
        <div className="bg-gray-200 p-4">
          <h2 className="text-[20px] font-bold">Enquiry Form</h2>
          <form action="" onSubmit={saveEnquiry}>
            <div className="py-3">
              <Label htmlFor="name">Your Name</Label>
              <TextInput
                type="text"
                id="name"
                value={formData.name}
                onChange={getValue}
                name="name"
                placeholder="Enter Your Name"
                required
              />
            </div>
            <div className="py-3">
              <Label htmlFor="email">Your Email</Label>
              <TextInput
                type="email"
                value={formData.email}
                onChange={getValue}
                name="email"
                id="email"
                placeholder="Enter Your Email"
                required
              />
            </div>
            <div className="py-3">
              <Label htmlFor="phone">Your Phone</Label>
              <TextInput
                type="text"
                id="phone"
                value={formData.phone}
                name="phone"
                onChange={getValue}
                placeholder="Enter Your Phone"
                required
              />
            </div>
            <div className="py-3">
              <Label htmlFor="message" value="Your Messsage" />
              <Textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={getValue}
                placeholder="Enter Your Message"
                required
                rows={4}
              />
            </div>
            <div className="py-3">
              <Button type="submit" className="w-full">
                {formData._id ? 'Update' : 'Save'}
              </Button>
            </div>
          </form>
        </div>
        <EnquiryList data={enquiryList} getAllenquiry={getAllenquiry} setFormData={setFormData}/>
      </div>
    </div>
  );
}

export default Enquiry;
