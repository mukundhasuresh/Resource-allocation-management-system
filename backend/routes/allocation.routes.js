const express = require("express");
const router = express.Router();
const allocationController = require("../controllers/allocation.controller");
const auth = require("../middleware/auth");
const role = require("../middleware/role");



router.post(
  "/request",
  auth,
  role("USER"),
  allocationController.requestAllocation
);

// ADMIN
router.get(
  "/",
  auth,
  role("ADMIN"),
  allocationController.getAllRequests
);

router.put(
  "/:id/approve",
  auth,
  role("ADMIN"),
  allocationController.approveRequest
);

router.put(
  "/:id/reject",
  auth,
  role("ADMIN"),
  allocationController.rejectRequest
);

router.get(
  "/my",
  auth,
  role("USER"),
  allocationController.getMyAllocations
);

module.exports = router;
