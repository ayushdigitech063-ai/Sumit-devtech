export type AdminUser = {
  id: string;
  name: string;
  email: string;
  role: "admin" | "editor";
  permissions?: string[];
};

