import type { Request, Response } from "express";
import { bookingServar } from "./booking.service";
import type { AUser } from "./booking.interface";
import sendResponse from "../../utils/sendResponse";

const bookingCreate = async (req:Request, res:Response) => {
    try {
        const result = await bookingServar.createBookingDB(req.body, req.user as AUser)
        sendResponse(res,{
            statusCode: 201,
            success: true,
            message: "Tickets booked successfully",
            data:result.rows[0]
    })
    } catch (error:any) {
        sendResponse(res,{
        statusCode: 400,
        success: false,
        message: error.message
    })
    }
}
const getAllBooking = async (req:Request, res:Response) => {
    try {
        const id = req.user?.id;
        const result = await bookingServar.getAllbookingDB(id as string)
        sendResponse(res,{
            statusCode: 201,
            success: true,
            message: "Bookings retrieved successfully",
            data:result.rows
        })
    } catch (error:any) {
        sendResponse(res,{
            statusCode: 400,
            success: false,
            message: error.message
        })
    }
}
const cancelBooking = async (req:Request, res:Response) => {
    try {
        const {id} = req.params;
        const user = req.user;
        
        const result = await bookingServar.cancelBookingDB(id as string, user as AUser );
        sendResponse(res,{
            statusCode: 200,
            success: true,
            message: "Booking cancelled successfully",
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
export const bookingController = {
    bookingCreate,
    getAllBooking,
    cancelBooking
}