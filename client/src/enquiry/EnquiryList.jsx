import React from "react";

import {
  Button,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeadCell,
  TableRow,
} from "flowbite-react";
import axios from "axios";
import { toast, ToastContainer } from "react-toastify";
function EnquiryList({ data ,getAllenquiry,setFormData}) {

  let deleteRow=(delid)=>{
    axios.delete(`http://localhost:8000/api/website/enquiry/delete/${delid}`)
    .then((res)=>{
      console.log(res.data);
      toast.success("Enquiry Deleted Successfully");
      getAllenquiry();
    })
  }

  let editRow=(editid)=>{
    axios.get(`http://localhost:8000/api/website/enquiry/edit/${editid}`)
    .then((res)=>{
      let data = res.data
      setFormData(data.enquiry);
    })
  }
  return (
    <div className="bg-gray-200 p-4">
      <ToastContainer/>
      <h2 className="text-[20px] font-bold mb-4 text-center">Enquiry List</h2>
      <div className="overflow-x-auto">
        <Table>
          <TableHead>
            <TableRow>
              <TableHeadCell>Sr No</TableHeadCell>
              <TableHeadCell>Name</TableHeadCell>
              <TableHeadCell>Email</TableHeadCell>
              <TableHeadCell>Phone</TableHeadCell>
              <TableHeadCell>Message</TableHeadCell>
              <TableHeadCell>Delete</TableHeadCell>
              <TableHeadCell>Edit</TableHeadCell>
            </TableRow>
          </TableHead>
          <TableBody className="divide-y">
            {data.length >= 1 ? (
              data.map((items, index) => {
                return (
                  <TableRow className="bg-white dark:border-gray-700 dark:bg-gray-800" key={index}>
                    <TableCell className="whitespace-nowrap font-medium text-gray-900 dark:text-white">
                      {index + 1}
                    </TableCell>
                    <TableCell>{items.name}</TableCell>
                    <TableCell>{items.email}</TableCell>
                    <TableCell>{items.phone}</TableCell>
                    <TableCell>{items.message}</TableCell>
                    <TableCell>
                      <Button
                        className="bg-red-500 font-medium text-white "
                        onClick={()=>deleteRow(items._id)}
                      >
                        Delete
                      </Button>
                    </TableCell>
                    <TableCell>
                      <Button
                      
                        className="font-medium text-white "
                        onClick={()=>editRow(items._id)}
                      >
                        Edit
                      </Button>
                    </TableCell>
                  </TableRow>
                );
              })
            ) : (
              <TableRow className="bg-white dark:border-gray-700 dark:bg-gray-800">
                <TableCell className="whitespace-nowrap font-medium text-gray-900 dark:text-white">
                  No Data Found
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}

export default EnquiryList;
