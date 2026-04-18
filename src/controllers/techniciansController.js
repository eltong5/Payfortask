const Technician = require('../models/technicians');
const User = require('../models/users');

const createProfile = async (req, res) => {
  try {
    const { skills, experience, location, description } = req.body;

    if (!skills || !experience || !location) {
      return res.status(400).json({ error: 'Skills, experience, and location are required' });
    }

    const existingProfile = await Technician.findByUserId(req.user.id);
    if (existingProfile) {
      return res.status(400).json({ error: 'Profile already exists' });
    }

    const profile = await Technician.create({
      userId: req.user.id,
      skills,
      experience,
      location,
      description,
    });

    res.status(201).json(profile);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

const getProfile = async (req, res) => {
  try {
    const profile = await Technician.findByUserId(req.user.id);
    if (!profile) {
      return res.status(404).json({ error: 'Profile not found' });
    }
    res.json(profile);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

const updateProfile = async (req, res) => {
  try {
    const { skills, experience, location, description } = req.body;
    const updates = {};
    if (skills) updates.skills = skills;
    if (experience) updates.experience = experience;
    if (location) updates.location = location;
    if (description) updates.description = description;

    const profile = await Technician.update(req.user.id, updates);
    res.json(profile);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

const listTechnicians = async (req, res) => {
  try {
    const technicians = await Technician.findAll();
    // Optionally join with users to get names
    const result = await Promise.all(
      technicians.map(async (tech) => {
        const user = await User.findById(tech.user_id);
        return { ...tech, user: { name: user.name, phone: user.phone } };
      })
    );
    res.json(result);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

const searchTechnicians = async (req, res) => {
  try {
    const { skill } = req.query;
    if (!skill) {
      return res.status(400).json({ error: 'Skill parameter required' });
    }
    const technicians = await Technician.searchBySkills(skill);
    res.json(technicians);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

module.exports = { createProfile, getProfile, updateProfile, listTechnicians, searchTechnicians };