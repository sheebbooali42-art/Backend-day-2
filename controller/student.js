import StudentModel from "../model/student.js";

// creaet API
const create = async (req,res)=>{
      try {
    const student = await StudentModel.findOne({email:email});
  if(student){
  return res.status(200).json({
    message:"Account Already exists",
    success:false,
  })
}    
    const data = await StudentModel.create({
      name:req.body.name,
      email:req.body.email,
      age:req.body.age,
      gender:req.body.gender,

    })
    res.status(200).json({
      message:"student account created",
      success:true,
     students: data,
    })
    
  } catch (error) {
    res.status(500).json({
      message:"internal server error",
      success:false,

    })
    
  }
 };



 const read =  async(req,res)=>{
   try {
    const  student = await StudentModel.find()
    res.status(200).json({
      message:"Student data fetch",
      success:true,
      students:student
    })
    
  } catch (error) {
     res.status(500).json({
      message:"internet server error",
      success:false
    })
  }  
 };

// update-API
const updateApi =async (req,res)=>{
      try {
    const id = req.params.id;
    const student  = await StudentModel.findById({_id:id})
     if(!student){
      return res.status(404).json({
        student:"student not found",
        success:false
      })
     }
     const NewRocord = await StudentModel.findByIdAndUpdate(id,{
      status:!student.status
     })
     res.status(200).json({
      message:"Status update",
      success:true,
      update:NewRocord
     })
    
    
  } catch (error) {
      res.status(500).json({
      message:"internet server error",
      success:false
    })
  }
};

// delete API 

const delet = async (req, res)=>{
 try {
    const id = req.params.id;
    const student  = await StudentModel.findByIdAndDelete(id)
     if(!student){
      return res.status(404).json({
        student:"student not found",
        success:false
      })
     }
     await StudentModel.deleteOne({_id:id})
     res.status(200).json({
      message:"Account deleted",
      success:true,
     }) 
    
  } catch (error) {
      res.status(500).json({
      message:"internet server error",
      success:false
    })
  }    

};
export {create,read,updateApi,delet}