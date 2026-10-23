import { createAdminClient } from "@/lib/supabase/admin";

export interface CustomBioLink {
  id: string;
  title: string;
  url: string;
  icon?: string;
  highlight?: boolean;
}

export interface BioPageData {
  id?: string;
  ownerId?: string;
  handle: string;
  displayName: string;
  bio?: string | null;
  avatarUrl?: string | null;
  theme?: "obsidian" | "midnight" | "emerald" | "minimal";
  socialLinks?: {
    twitter?: string | null;
    github?: string | null;
    linkedin?: string | null;
    youtube?: string | null;
    instagram?: string | null;
    website?: string | null;
    email?: string | null;
  };
  customLinks?: CustomBioLink[];
  updatedAt?: string;
}

// In-memory fallback map for dev & seamless operation before migration 002
const memoryBioStore = new Map<string, BioPageData>();

// Seed a default demo bio page for @tanzid if not present
memoryBioStore.set("tanzid", {
  handle: "tanzid",
  displayName: "Tanzid",
  bio: "Software Engineer & Builder. Creating cutting-edge web tools, private link infrastructure, and edge systems.",
  theme: "obsidian",
  socialLinks: {
    github: "https://github.com/MrTanzid",
    twitter: "https://twitter.com/tlinkbond",
    website: "https://ttech.bond",
  },
  customLinks: [
    {
      id: "1",
      title: "TTech: 410+ Free Online Web Tools",
      url: "https://ttech.bond",
      highlight: true,
    },
    {
      id: "2",
      title: "GitHub Open Source Projects",
      url: "https://github.com/MrTanzid",
    },
    {
      id: "3",
      title: "TLink Documentation and API",
      url: "/docs",
    },
  ],
});

export async function getBioPageByHandle(handle: string): Promise<BioPageData | null> {
  const normalized = handle.trim().toLowerCase();
  const adminDb = createAdminClient();

  try {
    const { data, error } = await adminDb
      .from("bio_pages")
      .select("*")
      .ilike("handle", normalized)
      .single();

    if (!error && data) {
      return {
        id: data.id,
        ownerId: data.owner_id,
        handle: data.handle,
        displayName: data.display_name,
        bio: data.bio,
        avatarUrl: data.avatar_url,
        theme: data.theme || "obsidian",
        socialLinks: data.social_links || {},
        customLinks: data.custom_links || [],
        updatedAt: data.updated_at,
      };
    }
  } catch {
    // Database table might not be migrated yet
  }

  // Fallback to memory
  return memoryBioStore.get(normalized) || null;
}

export async function getBioPageByOwner(ownerId: string): Promise<BioPageData | null> {
  const adminDb = createAdminClient();

  try {
    const { data, error } = await adminDb
      .from("bio_pages")
      .select("*")
      .eq("owner_id", ownerId)
      .single();

    if (!error && data) {
      return {
        id: data.id,
        ownerId: data.owner_id,
        handle: data.handle,
        displayName: data.display_name,
        bio: data.bio,
        avatarUrl: data.avatar_url,
        theme: data.theme || "obsidian",
        socialLinks: data.social_links || {},
        customLinks: data.custom_links || [],
        updatedAt: data.updated_at,
      };
    }
  } catch {
    // Fallback
  }

  for (const page of memoryBioStore.values()) {
    if (page.ownerId === ownerId) return page;
  }

  return null;
}

export async function saveBioPage(ownerId: string, bioData: BioPageData): Promise<BioPageData> {
  const normalized = bioData.handle.trim().toLowerCase().replace(/[^a-z0-9-_]/g, "");
  const adminDb = createAdminClient();

  const payload = {
    owner_id: ownerId,
    handle: normalized,
    display_name: bioData.displayName.trim() || normalized,
    bio: bioData.bio?.trim() || null,
    avatar_url: bioData.avatarUrl?.trim() || null,
    theme: bioData.theme || "obsidian",
    social_links: bioData.socialLinks || {},
    custom_links: bioData.customLinks || [],
    updated_at: new Date().toISOString(),
  };

  try {
    const { data, error } = await adminDb
      .from("bio_pages")
      .upsert(payload, { onConflict: "handle" })
      .select()
      .single();

    if (!error && data) {
      const saved: BioPageData = {
        id: data.id,
        ownerId: data.owner_id,
        handle: data.handle,
        displayName: data.display_name,
        bio: data.bio,
        avatarUrl: data.avatar_url,
        theme: data.theme,
        socialLinks: data.social_links,
        customLinks: data.custom_links,
        updatedAt: data.updated_at,
      };
      memoryBioStore.set(normalized, saved);
      return saved;
    }
  } catch {
    // Fallback
  }

  const memorySaved: BioPageData = {
    ...bioData,
    ownerId,
    handle: normalized,
    updatedAt: new Date().toISOString(),
  };
  memoryBioStore.set(normalized, memorySaved);
  return memorySaved;
}

