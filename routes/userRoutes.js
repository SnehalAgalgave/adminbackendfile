// routes/userRoutes.js

const express = require("express");
const router = express.Router();
const userController = require("../controllers/userController");
const auth = require("../middleware/auth");
const upload = require("../middleware/upload");

router.post("/register", upload.single("profileImage"), userController.register);
router.post("/login", userController.login);
router.post("/forgot-password", userController.forgotPassword);
router.post("/reset-password", userController.resetPassword);
router.get("/profile", auth, userController.getProfile);
router.put("/profile", auth, upload.single("profileImage"), userController.updateProfile);


router.post("/add", auth, upload.single("profileImage"), userController.addUser);
router.get("/all", auth, userController.getUsers);
router.get("/:id", auth, userController.getUserById);
router.delete("/:id", auth, userController.deleteUser);
router.put("/:id", auth, upload.single("profileImage"), userController.updateUser);

module.exports = router;