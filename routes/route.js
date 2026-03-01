
import express from "express";
import { 
  home, 
  student_new_record, 
  add_new_record, 
  edit_student_record,
  update_student_record,
  delete_student_record,
  search_student
} from "../controllers/home.js";

const router = express.Router();

router.get("/", home);
router.get("/new_record", student_new_record);
router.post("/new_record", add_new_record);

router.get("/edit/:id", edit_student_record);
router.post("/update/:id", update_student_record);
router.get("/delete/:id", delete_student_record);
router.get("/search", search_student);

export default router;