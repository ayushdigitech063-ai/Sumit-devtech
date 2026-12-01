import { Router, Request, Response } from "express";
import { Faq } from "../models/Faq";
import { Technology } from "../models/Technology";
import { Industry } from "../models/Industry";
import { requireAuth } from "../middelwares/auth";

const router = Router();

// ==================== FAQs ====================
router.get("/faqs", async (_req: Request, res: Response) => {
  try {
    const items = await Faq.find().sort({ order: 1, createdAt: 1 });
    return res.status(200).json({ success: true, data: items });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
});

router.post("/faqs", requireAuth, async (req: Request, res: Response) => {
  try {
    const created = await Faq.create(req.body);
    return res.status(201).json({ success: true, data: created });
  } catch (error: any) {
    return res.status(400).json({ success: false, message: error.message });
  }
});

router.put("/faqs/:id", requireAuth, async (req: Request, res: Response) => {
  try {
    const updated = await Faq.findByIdAndUpdate(req.params.id, { $set: req.body }, { new: true });
    if (!updated) return res.status(404).json({ success: false, message: "FAQ not found" });
    return res.status(200).json({ success: true, data: updated });
  } catch (error: any) {
    return res.status(400).json({ success: false, message: error.message });
  }
});

router.delete("/faqs/:id", requireAuth, async (req: Request, res: Response) => {
  try {
    await Faq.findByIdAndDelete(req.params.id);
    return res.status(200).json({ success: true, message: "FAQ deleted" });
  } catch (error: any) {
    return res.status(400).json({ success: false, message: error.message });
  }
});

// ==================== Technologies ====================
router.get("/technologies", async (_req: Request, res: Response) => {
  try {
    const items = await Technology.find().sort({ order: 1, createdAt: 1 });
    return res.status(200).json({ success: true, data: items });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
});

router.post("/technologies", requireAuth, async (req: Request, res: Response) => {
  try {
    const created = await Technology.create(req.body);
    return res.status(201).json({ success: true, data: created });
  } catch (error: any) {
    return res.status(400).json({ success: false, message: error.message });
  }
});

router.put("/technologies/:id", requireAuth, async (req: Request, res: Response) => {
  try {
    const updated = await Technology.findByIdAndUpdate(req.params.id, { $set: req.body }, { new: true });
    if (!updated) return res.status(404).json({ success: false, message: "Technology not found" });
    return res.status(200).json({ success: true, data: updated });
  } catch (error: any) {
    return res.status(400).json({ success: false, message: error.message });
  }
});

router.delete("/technologies/:id", requireAuth, async (req: Request, res: Response) => {
  try {
    await Technology.findByIdAndDelete(req.params.id);
    return res.status(200).json({ success: true, message: "Technology deleted" });
  } catch (error: any) {
    return res.status(400).json({ success: false, message: error.message });
  }
});

// ==================== Industries ====================
router.get("/industries", async (_req: Request, res: Response) => {
  try {
    const items = await Industry.find().sort({ order: 1, createdAt: 1 });
    return res.status(200).json({ success: true, data: items });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
});

router.post("/industries", requireAuth, async (req: Request, res: Response) => {
  try {
    const created = await Industry.create(req.body);
    return res.status(201).json({ success: true, data: created });
  } catch (error: any) {
    return res.status(400).json({ success: false, message: error.message });
  }
});

router.put("/industries/:id", requireAuth, async (req: Request, res: Response) => {
  try {
    const updated = await Industry.findByIdAndUpdate(req.params.id, { $set: req.body }, { new: true });
    if (!updated) return res.status(404).json({ success: false, message: "Industry not found" });
    return res.status(200).json({ success: true, data: updated });
  } catch (error: any) {
    return res.status(400).json({ success: false, message: error.message });
  }
});

router.delete("/industries/:id", requireAuth, async (req: Request, res: Response) => {
  try {
    await Industry.findByIdAndDelete(req.params.id);
    return res.status(200).json({ success: true, message: "Industry deleted" });
  } catch (error: any) {
    return res.status(400).json({ success: false, message: error.message });
  }
});

export default router;
