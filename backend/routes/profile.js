const express = require("express");
const router = express.Router();
const Profile = require("../models/Profile");


// CREATE PROFILE
router.post("/", async (req, res) => {
  try {

    const { name, skills, experience, summary } = req.body;

    const profile = new Profile({
      name,
      skills,
      experience,
      summary
    });

    await profile.save();

    res.json({
      message: "Profile created successfully",
      profile
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});


// // GET ALL CANDIDATES (for recruiters)
router.get("/", async (req, res) => {
  try {

    const profiles = await Profile.find();

    res.json(profiles);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET SINGLE PROFILE
router.get("/:id", async (req, res) => {
  try {
    console.log("ID RECEIVED:", req.params.id);
    const profile = await Profile.findById(req.params.id);

    if (!profile) {
      return res.status(404).json({ message: "Profile not found" });
    }

    res.json(profile);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
module.exports = router;