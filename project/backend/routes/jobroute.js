const express = require("express");

const router = express.Router();

const {
  getAllJobs,
  addJob,
  updateJob,
  deleteJob,
} = require("../controllers/jobcontroller");

// GET API
router.get("/", getAllJobs);

// POST API
router.post("/", addJob);

// PUT API
router.put("/:id", updateJob);

// DELETE
router.delete("/:id", deleteJob);


module.exports = router;