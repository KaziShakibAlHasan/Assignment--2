import { Router } from "express";
import { bookingController } from './booking.controller';
import auth from "../../middleware/auth.middleware";
import { USER_ROLE } from "../../types";

const router = Router();

router.post('/', auth(USER_ROLE.attendee, USER_ROLE.organizer), bookingController.bookingCreate);
router.get("/", auth(USER_ROLE.attendee, USER_ROLE.organizer), bookingController.getAllBooking);
router.patch('/:id/cancel', auth(USER_ROLE.attendee, USER_ROLE.organizer), bookingController.cancelBooking )
export const bookingRoute = router;