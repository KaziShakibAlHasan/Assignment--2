import { pool } from "../../config/db";
import type { AUser, EBooking } from "./booking.interface";

const createBookingDB = async (payload: EBooking, user: AUser) => {
    const { event_id, tickets_booked } = payload;
    if (!event_id || !tickets_booked || tickets_booked <= 0) {
        throw { statusCode: 400, message: "Invalid booking information" };
    }
    const event_result = await pool.query(`
        SELECT * FROM events
        WHERE id = $1
        `,[event_id]);
    if (event_result.rowCount === 0) {
      throw { statusCode: 404, message: "Event not found!!" };
    }
    if(event_result.rows[0].organizer_id === user.id){
        throw { statusCode: 403, message: "You cannot book your own event" };
    }
    if(new Date(event_result.rows[0].date) <= new Date()){
        throw { statusCode: 400, message: "Event has already passed" }
    }
    if (event_result.rows[0].available_seats < tickets_booked) {
      throw { statusCode: 400, message: "Insufficient available seats",};
    }
    const upd =await pool.query(`
         UPDATE events
        SET available_seats = available_seats - $1,
            updated_at = NOW()
        WHERE id = $2 AND available_seats >= $1
        `,[tickets_booked, event_id]);
    if (upd.rowCount === 0) {
      throw { statusCode: 400, message: "Insufficient available seats" };
    }
    const total_price = event_result.rows[0].price * tickets_booked;
    const result = await pool.query(`
        INSERT INTO bookings(
        event_id,
        attendee_id,
        tickets_booked,
        total_price,
        status
        ) VALUES($1,$2,$3,$4, 'confirmed') RETURNING *
        
        `,[event_id, user.id, tickets_booked, total_price]);
    return result;
}
const getAllbookingDB = async (id: string) => {
  const result = await pool.query(`
        SELECT 
        bookings.*,
        JSON_BUILD_OBJECT(
        'id', events.id,
        'title', events.title,
        'date', events.date,
        'location', events.location
        ) AS event
        FROM bookings
        JOIN events ON bookings.event_id = events.id
        WHERE bookings.attendee_id = $1
        ORDER BY bookings.created_at DESC
    
    `,[id])
    return result;
}
const cancelBookingDB = async (id: string, user: AUser) => {
    if(!id){
        throw {statusCode: 400, message: "Invalid ID"}
    }
    const booking_result  = await pool.query(`
        SELECT * FROM bookings
        WHERE id = $1
        `,[id]);
    if (booking_result.rowCount === 0) {
     throw { statusCode: 404, message: "Booking not found" };
    }
    if(booking_result.rows[0].attendee_id !== user.id){
         throw { statusCode: 403, message: "You cannot cancel someone else's booking" }
    }
    if(booking_result.rows[0].status === 'cancelled'){
        throw { statusCode: 409, message: "Booking already cancelled" }
    }
    
    const result = await pool.query(`    
        SELECT bookings.*, events.date
        FROM bookings
     JOIN events ON bookings.event_id = events.id
             WHERE bookings.id = $1
   `, [id])

    if(new Date(result.rows[0].date) <= new Date()){
        throw { statusCode: 400, message: "Event has already passed" }
    }
    const cancel_result = await pool.query(`
        UPDATE bookings
        SET status = 'cancelled',
        updated_at = NOW()
        WHERE id = $1 RETURNING *
        `,[id]);
    const update_result = await pool.query(`
        UPDATE events
        SET
         available_seats = available_seats + $1
         WHERE id = $2 
        `,[cancel_result.rows[0].tickets_booked, cancel_result.rows[0].event_id])
    return cancel_result
}
export const bookingServar = {
    createBookingDB,
    getAllbookingDB,
    cancelBookingDB
}