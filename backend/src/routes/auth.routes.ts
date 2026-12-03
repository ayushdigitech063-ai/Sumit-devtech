import { Router } from "express";
import {
  login,
  logout,
  me,
  updateProfile,
  changePassword,
  listAdmins,
  createAdmin,
  updateAdmin,
  deleteAdmin,
} from "../controllers/auth.controller";
import { requireAuth, requireSuperAdmin } from "../middelwares/auth";
import { loginLimiter } from "../middelwares/rate-limit";

const router = Router();
router.post("/login", loginLimiter, login);
router.post("/logout", logout);
router.get("/me", requireAuth, me);
router.put("/profile", requireAuth, updateProfile);
router.post("/change-password", requireAuth, changePassword);

// Super-admin team & sub-admin management
router.get("/admins", requireAuth, requireSuperAdmin, listAdmins);
router.post("/admins", requireAuth, requireSuperAdmin, createAdmin);
router.put("/admins/:id", requireAuth, requireSuperAdmin, updateAdmin);
router.delete("/admins/:id", requireAuth, requireSuperAdmin, deleteAdmin);

export default router;
