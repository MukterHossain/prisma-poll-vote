import { Prisma, User } from "@prisma/client"
import { prisma } from "../../config/db"

const createUser =async (payload: Prisma.UserCreateInput): Promise<User> =>{
    const createUser = await prisma.user.create({
        data: payload
    })
    return createUser
}
const getAllUsers =async () =>{
    
    const users = await prisma.user.findMany({
        select: {
            id: true,
            name: true,
            email:true,
            picture: true,
            role: true,
            phone: true,
            status: true,
            Posts: true,
            createdAt: true,
            updatedAt: true
        },
        orderBy: {createdAt: "asc"}
    })
    return users
}
const getUniqueUser =async (id:number) =>{
    
    const users = await prisma.user.findUnique({
        where: {id},
        select: {
            id: true,
            name: true,
            email:true,
            picture: true,
            phone:true,
            role: true,
            status: true,
            Posts: true,
            createdAt: true,
            updatedAt: true
        }
    })
    return users
}
const updateUser =async (id:number, payload: Partial<string>) =>{
   
     const rusult = await prisma.user.update({
        where: {id},
        data: payload
    })
    return rusult
}
const deleteUser =async (id:number) =>{
   
     const rusult = await prisma.user.delete({
        where: {id}
       
    })
    return rusult
}





export const UserService = {
    createUser,
    getAllUsers,
    getUniqueUser,
    updateUser,
    deleteUser
}