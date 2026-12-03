import type { Request, Response } from "express";
import { eventService } from "./event.service";
import sendResponse from "../../utils/sendResponse";
import type { AUser } from "./event.interface";


const eventCreate = async (req:Request, res:Response) => {
    try {
        const id  = req.user?.id
        console.log(id);
        console.log("body",req.body);
        const result = await eventService.eventCreateDB(id, req.body);
        sendResponse(res,{
            statusCode: 201,
            success: true,
            message: "Event created successfully",
            data: result.rows[0]
        })

    } catch (error:any) {
        sendResponse(res,{
            statusCode: 400,
            success: false,
            message: error.message
        })
    }
}
const allEventsGet = async (req:Request, res:Response) => {
    try {
        const result = await eventService.allEventGetDB(req.query.search as string)
        
        sendResponse(res,{
            statusCode: 200,
            success: true,
            message: "Events retrieved successfully",
            data: result.rows
        })
    } catch (error: any) {
        sendResponse(res,{
            statusCode: 400,
            success: false,
            message: error.message
        })
    }
}
const singelEventGet = async (req:Request, res:Response) => {
    try {
        const {id} = req.params;
        const result = await eventService.singelEventGetDB(id as string)
        sendResponse(res,{
            statusCode: 200,
            success: true,
            message: "Event created successfully",
            data: result.rows[0]
        })
        
    } catch (error: any) {
        sendResponse(res,{
            statusCode: 400,
            success: false,
            message: error.message
        })
    }
}
const eventUpdate = async (req:Request, res:Response) => {
    try {
        const {id} = req.params;
        
        const result = await eventService.eventUpdateDB(id as string, req.body)
        sendResponse(res, {
            statusCode: 200,
            success: true,
            message: "Event retrieved successfully",
            data: result.rows[0]
        })
        
    } catch (error: any) {
        sendResponse(res,{
            statusCode: 400,
            success: false,
            message: error.message
        })
    }
}
const eventDelete = async (req:Request, res:Response) => {
    try {
        const {id} = req.params;

        const result = await eventService.eventDeleteDB(id as string, req.user as AUser)
        sendResponse(res, {
            statusCode: 200,
            success: true,
            message: "Event deleted successfully",
            data: result.rows[0]
        })
    } catch (error: any) {
        sendResponse(res,{
            statusCode: 400,
            success: false,
            message: error.message
        })
    }
}
export const eventController = {
    eventCreate,
    allEventsGet,
    singelEventGet,
    eventUpdate,
    eventDelete
}