import type { Request, Response, NextFunction } from "express";
import { HeroBanner } from "../models/HeroBanner";
import { HomeProjectSection } from "../models/HomeProject";
import { HomeSectionsConfig } from "../models/HomeSectionsConfig";
import { About } from "../models/About";
import { WorkProcess } from "../models/WorkProcess";
import { WhyLead } from "../models/WhyLead";
import { WhyChoose } from "../models/WhyChoose";
import {
  updateHeroSchema,
  updateAboutSchema,
  updateWorkProcessSchema,
  updateWhyLeadSchema,
  updateWhyChooseSchema,
  updateHomeProjectsSchema,
} from "../validators/homeContent.schema";
import { uploadToCloudinary, deleteFromCloudinary } from "../config/cloudinary";



export async function getHeroBanner(_req: Request, res: Response, next: NextFunction) {
  try {
    let hero = await HeroBanner.findOne();
    if (!hero) {
      hero = await HeroBanner.create({});
    }
    return res.status(200).json({
      success: true,
      data: hero,
    });
  } catch (err) {
    next(err);
  }
}

export async function updateHeroBanner(req: Request, res: Response, next: NextFunction) {
  try {
    const parsed = updateHeroSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({
        success: false,
        message: "Invalid hero banner data.",
        errors: parsed.error.issues.map((i) => `${i.path.join(".")}: ${i.message}`),
      });
    }

    const hero = await HeroBanner.findOneAndUpdate(
      {},
      { $set: parsed.data },
      { new: true, upsert: true }
    );

    return res.status(200).json({
      success: true,
      message: "Hero banner updated successfully.",
      data: hero,
    });
  } catch (err) {
    next(err);
  }
}



export async function getAbout(_req: Request, res: Response, next: NextFunction) {
  try {
    let about = await About.findOne();
    if (!about) {
      about = await About.create({});
    }
    return res.status(200).json({
      success: true,
      data: about,
    });
  } catch (err) {
    next(err);
  }
}

export async function updateAbout(req: Request, res: Response, next: NextFunction) {
  try {
    const parsed = updateAboutSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({
        success: false,
        message: "Invalid about section data.",
        errors: parsed.error.issues.map((i) => `${i.path.join(".")}: ${i.message}`),
      });
    }

    let about = await About.findOne();
    if (!about) {
      about = await About.create({});
    }

    // Handle Image Upload / Delete
    const files = (req.files as Express.Multer.File[]) || [];
    const imageFile = files.find((f) => f.fieldname === "image");

    if (imageFile) {
      if (about.image?.publicId) {
        await deleteFromCloudinary(about.image.publicId);
      }
      const uploaded = await uploadToCloudinary(imageFile.buffer, "about_section");
      about.image = { url: uploaded.url, publicId: uploaded.publicId };
    } else if (parsed.data.imageUrl !== undefined) {
      about.image = { url: parsed.data.imageUrl, publicId: "" };
    } else if (parsed.data.galleryImages && parsed.data.galleryImages.length > 0) {
      about.image = { url: parsed.data.galleryImages[0], publicId: "" };
    }

    const { imageUrl: _ignoredImageUrl, ...restAbout } = parsed.data;
    Object.assign(about, restAbout);
    await about.save();

    return res.status(200).json({
      success: true,
      message: "About section updated successfully.",
      data: about,
    });
  } catch (err) {
    next(err);
  }
}


export async function getWorkProcess(_req: Request, res: Response, next: NextFunction) {
  try {
    let process = await WorkProcess.findOne();
    if (!process) {
      process = await WorkProcess.create({});
    }
    return res.status(200).json({
      success: true,
      data: process,
    });
  } catch (err) {
    next(err);
  }
}

export async function updateWorkProcess(req: Request, res: Response, next: NextFunction) {
  try {
    const parsed = updateWorkProcessSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({
        success: false,
        message: "Invalid work process data.",
        errors: parsed.error.issues.map((i) => `${i.path.join(".")}: ${i.message}`),
      });
    }

    const process = await WorkProcess.findOneAndUpdate(
      {},
      { $set: parsed.data },
      { new: true, upsert: true }
    );

    return res.status(200).json({
      success: true,
      message: "Work process updated successfully.",
      data: process,
    });
  } catch (err) {
    next(err);
  }
}


export async function getWhyLead(_req: Request, res: Response, next: NextFunction) {
  try {
    let lead = await WhyLead.findOne();
    if (!lead) {
      lead = await WhyLead.create({});
    }
    return res.status(200).json({
      success: true,
      data: lead,
    });
  } catch (err) {
    next(err);
  }
}

export async function updateWhyLead(req: Request, res: Response, next: NextFunction) {
  try {
    const parsed = updateWhyLeadSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({
        success: false,
        message: "Invalid why-lead data.",
        errors: parsed.error.issues.map((i) => `${i.path.join(".")}: ${i.message}`),
      });
    }

    const lead = await WhyLead.findOneAndUpdate(
      {},
      { $set: parsed.data },
      { new: true, upsert: true }
    );

    return res.status(200).json({
      success: true,
      message: "Why lead section updated successfully.",
      data: lead,
    });
  } catch (err) {
    next(err);
  }
}



export async function getWhyChoose(_req: Request, res: Response, next: NextFunction) {
  try {
    let choose = await WhyChoose.findOne();
    if (!choose) {
      choose = await WhyChoose.create({});
    }
    return res.status(200).json({
      success: true,
      data: choose,
    });
  } catch (err) {
    next(err);
  }
}

export async function updateWhyChoose(req: Request, res: Response, next: NextFunction) {
  try {
    const parsed = updateWhyChooseSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({
        success: false,
        message: "Invalid why-choose data.",
        errors: parsed.error.issues.map((i) => `${i.path.join(".")}: ${i.message}`),
      });
    }

    let choose = await WhyChoose.findOne();
    if (!choose) {
      choose = await WhyChoose.create({});
    }

 
    if (parsed.data.tagline !== undefined) choose.tagline = parsed.data.tagline;
    if (parsed.data.heading !== undefined) choose.heading = parsed.data.heading;
    if (parsed.data.subheading !== undefined) choose.subheading = parsed.data.subheading;

    const files = (req.files as Express.Multer.File[]) || [];
    
    // Ensure cards array exists
    if (!choose.cards || choose.cards.length === 0) {
      choose.cards = [] as any;
    }

    const totalCardsCount = Math.max(choose.cards.length, parsed.data.cards?.length || 0, 4);

    for (let i = 0; i < totalCardsCount; i++) {
     
      if (!choose.cards[i]) {
        choose.cards[i] = {
          stepNumber: String(i + 1).padStart(2, "0"),
          title: "",
          description: "",
          image: { url: "", publicId: "" },
        } as any;
      }

      // 1. Text updates
      if (parsed.data.cards && parsed.data.cards[i]) {
        if (parsed.data.cards[i].stepNumber !== undefined) {
          choose.cards[i].stepNumber = parsed.data.cards[i].stepNumber;
        }
        if (parsed.data.cards[i].title !== undefined) {
          choose.cards[i].title = parsed.data.cards[i].title;
        }
        if (parsed.data.cards[i].description !== undefined) {
          choose.cards[i].description = parsed.data.cards[i].description;
        }
      }

      // 2. Image update (field: cardImage_0, cardImage_1, etc.)
      const file = files.find((f) => f.fieldname === `cardImage_${i}`);
      if (file) {
        const oldPublicId = choose.cards[i]?.image?.publicId;
        if (oldPublicId && typeof oldPublicId === "string" && oldPublicId.trim() !== "") {
          await deleteFromCloudinary(oldPublicId);
        }

        const uploaded = await uploadToCloudinary(file.buffer, "why_choose_cards");
        choose.cards[i].image = {
          url: uploaded.url,
          publicId: uploaded.publicId,
        };
      }
    }

    
    choose.markModified("cards");
    await choose.save();

    return res.status(200).json({
      success: true,
      message: "Why choose section updated successfully.",
      data: choose,
    });
  } catch (err) {
    next(err);
  }
}


export async function getHomeProjects(_req: Request, res: Response, next: NextFunction) {
  try {
    let sectionData = await HomeProjectSection.findOne();
    if (!sectionData) {
      sectionData = await HomeProjectSection.create({
        tagline: "OUR PROJECTS",
        heading: "Check Out Our Work",
        buttonText: "View All Projects",
        projects: [],
      });
    }

    return res.status(200).json({
      success: true,
      data: sectionData,
    });
  } catch (err) {
    next(err);
  }
}

export async function updateHomeProjects(req: Request, res: Response, next: NextFunction) {
  try {
    const parsed = updateHomeProjectsSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({
        success: false,
        message: "Invalid home projects data.",
        errors: parsed.error.issues.map((i) => `${i.path.join(".")}: ${i.message}`),
      });
    }

    let section: any = await HomeProjectSection.findOne();
    if (!section) {
      section = await HomeProjectSection.create({
        tagline: "OUR PROJECTS",
        heading: "Check Out Our Work",
        buttonText: "View All Projects",
        projects: [],
      });
    }

    // Top-level text fields
    if (parsed.data.tagline !== undefined) section.tagline = parsed.data.tagline;
    if (parsed.data.heading !== undefined) section.heading = parsed.data.heading;
    if (parsed.data.buttonText !== undefined) section.buttonText = parsed.data.buttonText;

    const files = (req.files as Express.Multer.File[]) || [];
    const incomingProjects = parsed.data.projects || [];

    // Agar projects aaye hain request me toh unhe update / map karein
    if (incomingProjects.length > 0) {
      const updatedProjects = [];

      for (let i = 0; i < incomingProjects.length; i++) {
        const incoming = incomingProjects[i];
        const existing = section.projects?.[i] || {};

        let image = existing.image || { url: "", publicId: "" };

        // Check if a new file is uploaded for this card
        const file = files.find((f) => f.fieldname === `projectImage_${i}`);
        if (file) {
          if (image.publicId && typeof image.publicId === "string" && image.publicId.trim() !== "") {
            await deleteFromCloudinary(image.publicId);
          }
          const uploaded = await uploadToCloudinary(file.buffer, "portfolio");
          image = {
            url: uploaded.url,
            publicId: uploaded.publicId,
          };
        }

        updatedProjects.push({
          title: incoming.title ?? existing.title ?? "",
          category: incoming.category ?? existing.category ?? "",
          domain: incoming.domain ?? existing.domain ?? "",
          projectUrl: incoming.projectUrl ?? existing.projectUrl ?? "",
          image,
        });
      }

      section.projects = updatedProjects;
    }

    section.markModified("projects");
    await section.save();

    return res.status(200).json({
      success: true,
      message: "Projects section updated successfully.",
      data: section,
    });
  } catch (err) {
    next(err);
  }
}

export async function getHomeSectionsConfig(_req: Request, res: Response, next: NextFunction) {
  try {
    let config = await HomeSectionsConfig.findOne();
    if (!config) {
      config = await HomeSectionsConfig.create({});
    }
    return res.status(200).json({
      success: true,
      data: config,
    });
  } catch (err) {
    next(err);
  }
}

export async function updateHomeSectionsConfig(req: Request, res: Response, next: NextFunction) {
  try {
    let config = await HomeSectionsConfig.findOne();
    if (!config) {
      config = await HomeSectionsConfig.create({});
    }

    const allowedSections = [
      "servicesSection",
      "realBusinesses",
      "projectsSection",
      "clientsSection",
      "industriesSection",
      "testimonialsSection",
      "technologySection",
      "teamSection",
      "globalSection",
      "faqSection",
    ] as const;

    for (const key of allowedSections) {
      if (req.body[key] && typeof req.body[key] === "object") {
        (config as any)[key] = {
          ...((config as any)[key]?.toObject?.() || (config as any)[key] || {}),
          ...req.body[key],
        };
        config.markModified(key);
      }
    }

    await config.save();

    return res.status(200).json({
      success: true,
      message: "Home sections configuration updated successfully.",
      data: config,
    });
  } catch (err) {
    next(err);
  }
}