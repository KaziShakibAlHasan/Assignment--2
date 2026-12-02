import { pool } from "../../config/db";
import type { AUser, ECreate, EUpdate } from "./event.interface";

const eventCreateDB = async (id: string, payload: ECreate) => {
  const { title, description, category, date, location, total_seats, price } =
    payload;
  const result = await pool.query(
    `
        INSERT INTO events (title, description, category, date, location, total_seats, available_seats, price, organizer_id) VALUES($1,$2,$3,$4, $5, $6, $7, $8, $9) RETURNING *
        `,
    [
      title,
      description,
      category,
      date,
      location,
      total_seats,
      total_seats,
      price,
      id,
    ],
  );
  return result;
};
const allEventGetDB = async (search: string) => {
  let sql = `SELECT * FROM events`;
  let params: any[] = [];
  if (search) {
    sql = `SELECT * FROM events WHERE title ILIKE $1 OR description ILIKE $1`;
    params = [`%${search}%`];
  }
  const result = await pool.query(sql, params);
  return result;
};
const singelEventGetDB = async (id: string) => {
  const result = await pool.query(
    `
                        SELECT
                        events.*,
                        JSON_BUILD_OBJECT('id', users.id,'name', users.name,
                            'email', users.email) AS organizer
                        FROM events
                        JOIN users
                        ON events.organizer_id = users.id
                        WHERE events.id = $1
                    `,
    [id],
  );
  
  return result;
};
const eventUpdateDB = async (id: string, payload: EUpdate) => {
  const { title, description, category, date, location, total_seats, price } =
    payload;

  let available_seats = null;

  if (total_seats !== undefined) {
    const soldResult = await pool.query(
      `
     SELECT COALESCE(SUM(tickets_booked), 0) AS sold
    FROM bookings
    WHERE event_id = $1 AND status = $2
    `,
      [id, "confirmed"],
    );

    const sold = Number(soldResult.rows[0].sold);

    available_seats = total_seats - sold;

    if (available_seats < 0) {
      throw new Error("Total seats cannot be less than sold tickets");
    }
  }

  const result = await pool.query(
    `
        UPDATE events
            SET
            title = COALESCE ($1, title),
            description = COALESCE ($2, description),
            category = COALESCE ($3, category),
            date = COALESCE ($4, date),
            location = COALESCE ($5, location),
            total_seats = COALESCE ($6, total_seats),
            available_seats = COALESCE ($7, available_seats),
            price = COALESCE ($8, price),
             updated_at = NOW()
         WHERE id = $9  RETURNING *
            
        `,
    [
      title ?? null,
      description ?? null,
      category ?? null,
      date ?? null,
      location ?? null,
      total_seats ?? null,
      available_seats ?? null,
      price ?? null,
      id
    ],
  );
  return result
};
const eventDeleteDB = async (id:string, user:AUser) => {
    const event_result = await pool.query(`
        SELECT * FROM events
        WHERE id = $1
      `,[id])
    if(event_result.rowCount === 0){
      throw { statusCode: 404, message: "Event not found!!" };
    }
    if(event_result.rows[0].organizer_id !== user.id){
      throw { statusCode: 403, message: "You cannot delete someone else's event" };
    }
    const booking_result = await pool.query(`
      SELECT * FROM bookings
        WHERE event_id = $1 AND status = 'confirmed'
      `,[id])
    if (booking_result.rowCount !== 0) {
    throw { statusCode: 400, message: "event has confirmed bookings!!"
    };}
    const result = await pool.query(`
        DELETE FROM  events  WHERE id = $1 
      `,[id])
    return result 
}
export const eventService = {
  eventCreateDB,
  allEventGetDB,
  singelEventGetDB,
  eventUpdateDB,
  eventDeleteDB
};

