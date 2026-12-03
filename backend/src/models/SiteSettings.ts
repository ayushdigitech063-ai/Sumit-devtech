import mongoose, { Document, Schema } from "mongoose";

export interface IServiceMenuItem {
  label: string;
  desc: string;
  href: string;
}

export interface IServiceMenuCategory {
  title: string;
  items: IServiceMenuItem[];
}

export interface ISubNavbarLink {
  label: string;
  href: string;
}

export interface ISiteSettings extends Document {
  phone1Number: string;
  phone1Label: string;
  phone2Number: string;
  phone2Label: string;
  availabilityText: string;
  companyEmail?: string;
  whatsappNumber?: string;
  serviceMenu?: IServiceMenuCategory[];
  subNavbarLinks?: ISubNavbarLink[];
  updatedAt: Date;
}

const SiteSettingsSchema = new Schema<ISiteSettings>(
  {
    phone1Number: { type: String, default: "+91-9461560344", trim: true },
    phone1Label: { type: String, default: "Sales & Marketing Team", trim: true },
    phone2Number: { type: String, default: "+91-6201533997", trim: true },
    phone2Label: { type: String, default: "Founder Sumit Kumar Mishra", trim: true },
    availabilityText: { type: String, default: "Available Mon - Sat (9am - 8pm IST)", trim: true },
    companyEmail: { type: String, default: "info@websitedevelopmentcompany4u.com", trim: true },
    whatsappNumber: { type: String, default: "+919461560344", trim: true },
    serviceMenu: {
      type: [
        {
          title: { type: String, required: true, trim: true },
          items: [
            {
              label: { type: String, required: true, trim: true },
              desc: { type: String, default: "", trim: true },
              href: { type: String, required: true, trim: true },
            },
          ],
        },
      ],
      default: undefined,
    },
    subNavbarLinks: {
      type: [
        {
          label: { type: String, required: true, trim: true },
          href: { type: String, required: true, trim: true },
        },
      ],
      default: undefined,
    },
  },
  { timestamps: true }
);

export const SiteSettingsModel = mongoose.model<ISiteSettings>("SiteSettings", SiteSettingsSchema);
