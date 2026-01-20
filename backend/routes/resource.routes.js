const express = require("express");
const router = express.Router();
const resourceController = require("../controllers/resource.controller");
const auth = require("../middleware/auth");
const role = require("../middleware/role");

router.post("/", auth, role("ADMIN"), resourceController.createResource);
router.get("/", auth, resourceController.getResources);

module.exports = router;
