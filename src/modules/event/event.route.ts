import { Router } from "express";
import auth from "../../middleware/auth.middleware";
import { eventController } from "./event.controller";
import { USER_ROLE } from "../../types";

const router = Router();

router.post("/", auth(USER_ROLE.organizer), eventController.eventCreate)
router.get("/", eventController.allEventsGet)
router.get("/:id", eventController.singelEventGet)
router.patch("/:id", auth(USER_ROLE.organizer),  eventController.eventUpdate)
router.delete('/:id', auth(USER_ROLE.organizer), eventController.eventDelete )
export const eventRoute = router;