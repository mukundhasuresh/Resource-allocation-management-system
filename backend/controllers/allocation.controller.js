const Allocation = require("../models/Allocation");
const Resource = require("../models/Resource");
const User = require("../models/User");

exports.requestAllocation = async (req, res) => {
  try {
    const { resourceId } = req.body;
    const userId = req.user.userId;

    const resource = await Resource.findByPk(resourceId);
    if (!resource) {
      return res.status(404).json({ message: "Resource not found" });
    }

    const existingRequest = await Allocation.findOne({
      where: { userId, resourceId }
    });

    if (existingRequest) {
      return res.status(400).json({ message: "Request already exists" });
    }

    const allocation = await Allocation.create({
      userId,
      resourceId,
      status: "PENDING"
    });

    res.status(201).json(allocation);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getAllRequests = async (req, res) => {
  try {
    const allocations = await Allocation.findAll({
      include: [User, Resource]
    });
    res.json(allocations);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.approveRequest = async (req, res) => {
  try {
    const allocation = await Allocation.findByPk(req.params.id);
    if (!allocation) {
      return res.status(404).json({ message: "Request not found" });
    }

    const resource = await Resource.findByPk(allocation.resourceId);

    if (resource.is_allocated) {
      return res.status(400).json({ message: "Resource already allocated" });
    }

    allocation.status = "APPROVED";
    resource.is_allocated = true;

    await allocation.save();
    await resource.save();

    res.json({ message: "Allocation approved" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.rejectRequest = async (req, res) => {
  try {
    const allocation = await Allocation.findByPk(req.params.id);
    if (!allocation) {
      return res.status(404).json({ message: "Request not found" });
    }

    allocation.status = "REJECTED";
    await allocation.save();

    res.json({ message: "Allocation rejected" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getMyAllocations = async (req, res) => {
  try {
    const userId = req.user.userId;

    const allocations = await Allocation.findAll({
      where: { userId },
      include: [Resource]
    });

    res.json(allocations);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
