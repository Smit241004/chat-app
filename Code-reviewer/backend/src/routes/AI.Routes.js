const express = require('express');
const aiController = require("../controller/AI.controller")

const router = express.Router();


router.post("/get-review", aiController.getReview)


module.exports = router;    