import { Request, Response } from "express";
import { UserService } from "./user.service";


const createUser = async (req: Request, res: Response) => {
    try {
        const result = await UserService.createUser(req.body)
        console.log(result)

        res.status(201).json({
            success: true,
            message: "User created successfully.",
            data: result
        })
    } catch (error) {
        res.status(500).json({
            success: false,
            message: `Failed to create user: ${error}`,
        })
    }

}
const getAllUsers = async (req: Request, res: Response) => {
    try {
        const result = await UserService.getAllUsers()
        console.log(result)

        res.status(201).json({
            success: true,
            message: "User data retrived successfully.",
            data: result
        })
    } catch (error) {
        res.status(200).json({
            success: false,
            message: `Failed to user data fetch: ${error}`,
        })
    }

}
const getUniqueUser = async (req: Request, res: Response) => {
    try {
        const result = await UserService.getUniqueUser(Number(req.params.id))
        console.log(result)

        res.status(200).json({
            success: true,
            message: "Single User data retrived successfully.",
            data: result
        })
    } catch (error) {
        res.status(500).json({
            success: false,
            message: `Failed to user data fetch: ${error}`,
        })
    }

}
const updateUser = async (req: Request, res: Response) => {
    try {
        const result = await UserService.updateUser(Number(req.params.id), req.body)
        console.log(result)

        res.status(200).json({
            success: true,
            message: "User data update successfully.",
            data: result
        })
    } catch (error) {
        res.status(500).json({
            success: false,
            message: `Failed to user data update: ${error}`,
        })
    }

}
const deleteUser = async (req: Request, res: Response) => {
    try {
        const result = await UserService.deleteUser(Number(req.params.id))
        console.log(result)

        res.status(200).json({
            success: true,
            message: "User data delete successfully.",
            data: null
        })
    } catch (error) {
        res.status(500).json({
            success: false,
            message: `Failed to user data delete: ${error}`,
        })
    }

}


export const UserController = {
    createUser,
    getAllUsers,
    getUniqueUser,
    updateUser,
    deleteUser
}