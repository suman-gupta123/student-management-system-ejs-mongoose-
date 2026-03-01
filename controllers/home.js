
import Student from "../models/studentSchema.js";

// Home page – show all student records
const home = async (req, res) => {
  try {
    const records = await Student.find();
    res.render("index", { records });
  } catch (error) {
    console.error("Error fetching student records:", error.message);
    res.status(500).send("Server Error");
  }
};

// Show Add New Student Record page
const student_new_record = async (req, res) => {
  try {
    res.render("student_new_record");
  } catch (error) {
    console.error("Error rendering new record page:", error.message);
    res.status(500).send("Server Error");
  }
};

// Handle Add New Student form submission
const add_new_record = async (req, res) => {
  try {
    const { name, email, city, contact } = req.body;

    const existing = await Student.findOne({ email });
    if (existing) {
      return res.status(400).send("Email already exists");
    }

    const newStudent = new Student({
      name,
      email,
      city,
      contact
    });

    await newStudent.save();

    res.redirect("/");
  } catch (error) {
    console.error("Error adding new student:", error.message);
    res.status(500).send("Server Error");
  }
};

// Show Edit Page
const edit_student_record = async (req, res) => {
  try {
    const record = await Student.findById(req.params.id);

    if (!record) {
      return res.status(404).send("Student not found");
    }

    res.render("edit_student_record", { record });
  } catch (error) {
    console.log(error.message);
    res.status(500).send("Server Error");
  }
};

// UPDATE Student Record  ✅ (THIS WAS MISSING)
const update_student_record = async (req, res) => {
  try {
    const { name, email, city, contact } = req.body;

    await Student.findByIdAndUpdate(req.params.id, {
      name,
      email,
      city,
      contact
    });

    res.redirect("/");
  } catch (error) {
    console.log(error.message);
    res.status(500).send("Server Error");
  }
};



const delete_student_record = async (req, res) => {
  try {
    await Student.findByIdAndDelete(req.params.id);
    res.redirect("/");
  } catch (error) {
    console.error(error.message);
    res.status(500).send("Server Error");
  }
};


//find student
// FIND / SEARCH STUDENT
const search_student = async (req, res) => {
  try {
    const query = req.query.q;

    if (!query) {
      return res.redirect("/");
    }

    const records = await Student.find({
      name: { $regex: query, $options: "i" } // case-insensitive
    });

    res.render("index", { records });  // ✅ MUST BE records
  } catch (error) {
    console.error(error.message);
    res.status(500).send("Server Error");
  }
};
// EXPORT ALL FUNCTIONS
export {
  home,
  student_new_record,
  add_new_record,
  edit_student_record,
  update_student_record,
  delete_student_record,
  search_student
};