const Resource = require("../models/Resource");

exports.createResource = async (req, res) => {
  try {
    const { name, description } = req.body;

    const resource = await Resource.create({
      name,
      description
    });

    res.status(201).json(resource);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getResources = async (req, res) => {
  try {
    const resources = await Resource.findAll();
    res.json(resources);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
