//  import { addDoc, collection, deleteDoc, getDocs, updateDoc, doc, } from "firebase/firestore"
// import { db } from "../../../config/firebase.config"

// //Get the collection reference from DB..
//  const employeeCollectionRef = collection(db, "Employee")

// // //Get all the employee
//  const getEmployess = () => {
//   const employeeList = getDocs(employeeCollectionRef)
//    return employeeList;
//  }

// // //the method is used to get simgle employee
//  const getEmployee = (id) => {
//     const employeeDoc = doc(db, "Employee", id)
//    return employeeDoc;
//  }

// // //Add employee
// const addEmployee = (newEmp) =>{
//     return addDoc(employeeCollectionRef, newEmp)

//  }


// // //update a employee
//  const updateEmployee = async(id, employeeUpdates) => {
//     try{
//        const employeeDoc = doc(db, "Employee", id)
//          await updateDoc(employeeDoc, employeeUpdates);
//            console.log("Employee updating successfully")

//    }
//    catch(error){
//        console.log("Error updating employee: ", error)
//    }
//  }

// // //delete an employee
// const deleteEmployee = (id) => {
//     const employeeDoc = doc(id, "Employee", id);
//    return deleteDoc(employeeDoc)
//  }

//  const CRUD_OP = {
//     getEmployess,
//    getEmployee,
// addEmployee,
// updateEmployee,
// deleteEmployee
// }
// export default CRUD_OP;


import { 
  addDoc, 
  collection, 
  deleteDoc, 
  getDocs, 
  updateDoc, 
  doc, 
  getDoc 
} from "firebase/firestore";
import { db } from "../../../config/firebase.config";

// Collection reference
const employeeCollectionRef = collection(db, "Employee");

// Get all employees
const getEmployess = () => {
  return getDocs(employeeCollectionRef);
};

// Get single employee
const getEmployee = async (id) => {
  const employeeDoc = doc(db, "Employee", id);
  return await getDoc(employeeDoc);
};

// Add employee
const addEmployee = (newEmp) => {
  return addDoc(employeeCollectionRef, newEmp);
};

// Update employee
const updateEmployee = async (id, employeeUpdates) => {
  try {
    const employeeDoc = doc(db, "Employee", id);
    await updateDoc(employeeDoc, employeeUpdates);
    console.log("Employee updated successfully");
  } catch (error) {
    console.log("Error updating employee: ", error);
  }
};

// Delete employee
const deleteEmployee = (id) => {
  const employeeDoc = doc(db, "Employee", id);
  return deleteDoc(employeeDoc);
};

const CRUD_OP = {
  getEmployess,
  getEmployee,
  addEmployee,
  updateEmployee,
  deleteEmployee,
};

export default CRUD_OP;
