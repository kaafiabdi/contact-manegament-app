import usermodel from "../models/usermodel.js";
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"
import contact from "../models/contact.js";

const Register = async(req,res)=>{
    try{
        const {username,email,password,role}= req.body
        const hubiye = await usermodel.findOne({email})
        if(hubiye){
            return res.status(400).json({
                success:false,
                message:"userkan hore ayuu ujiray"
            })
        }

        const salt = await bcrypt.genSalt(10)
        const hashPassword = await bcrypt.hash(password,salt)

        const newUser = await usermodel.create({
            username,
            email,
            password:hashPassword,
            role
        })

        res.status(201).json({
                success:true,
                user:newUser
            })
        
    }catch(err){
        console.log(err);
        
    }
}

const login = async(req,res)=>{
    try{
        const {email,password}= req.body
        const hubiye = await usermodel.findOne({email})
        if(!hubiye){
            return res.status(400).json({
                success:false,
                message:"userkan majiro"
            })
        }

        const usertoken = await jwt.sign({
            username:hubiye.username,
            email:hubiye.email,
            password:hubiye.password,
            role:hubiye.role
        },
        process.env.sir_qarsoon,
        {expiresIn:"1000m"}
    )
        

        res.status(201).json({
                success:true,
                user:{
                     username:hubiye.username,
                     email:hubiye.email,
                     password:hubiye.password,
                     role:hubiye.role
                },
                token:usertoken
            })
        
    }catch(err){
        console.log(err);
        
    }
}

const RegisterContact = async(req,res)=>{
    const{name,email,address,phone} = req.body

    if(!name || !email || !address || !phone){
       return res.status(500).json({
            success:false,
            message:"xogtaada waxbaa ka dhiman"
        })
    }
    const newcontact = await contact.create({
        name,
        email,
        phone,
        address
    })

     res.status(200).json({
            success:true,
            message:"contact gan waa la xareeyay",
            contact:newcontact
        })

}

const getContact = async(req,res)=>{
    try{
    const baadhe = await contact.find({})
     res.status(200).json({
            success:true,
            message:"contact oodhan waa kuwaanaa",
            contactoos:baadhe
        })

    }catch(err){
        console.log(err);
        
    }  


    

}

const update = async(req,res)=>{
    try{
        const {name,email,address,phone}= req.body
        const id = req.params.id

        const baadhe = await contact.findById(id)

        if(!baadhe){
            return res.status(400).json({
                success:false,
                message:"contact gan majiro"
            })

        }

        const newcontact = await contact.findByIdAndUpdate(id,{name,email,address,phone},{new:true})

          res.status(201).json({
                success:true,
                newcontact:newcontact
            })

       
        
    }catch(err){
        console.log(err);
        
    }
}


const Delete = async(req,res)=>{
    const idlahelay = req.params.id

    const baadhe = await contact.findById(idlahelay)
    await contact.findByIdAndDelete(idlahelay)
     
    res.status(201).json({
         success:true,
         message:"waa la deletay"
            })

} 


export default {
    Register,
    login,
    RegisterContact,
    getContact,
    update,
    Delete
}


//  const hubiye = await usermodel.findOne({email})
//         if(hubiye){
//             return res.status(400).json({
//                 success:false,
//                 message:"userkan hore ayuu ujiray"
//             })
//         }

//         const salt = await bcrypt.genSalt(10)
//         const hashPassword = await bcrypt.hash(password,salt)

//         const newUser = await usermodel.create({
//             username,
//             email,
//             password:hashPassword,
//             role
//         })

//         res.status(201).json({
//                 success:true,
//                 user:newUser
//             })