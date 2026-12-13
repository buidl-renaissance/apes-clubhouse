import type { IncomingMessage } from "http";
import { SELF_SLUG } from "./content";

export const BLOCK_MEMBERS_URL =
  "https://registry.builddetroit.xyz/api/registry/blocks/russell-industrial-center";

export interface BlockMember {
  slug: string;
  name: string;
  websiteUrl: string;
  logoUrl: string;
}

interface BlockResponse {
  block?: {
    slug?: string;
    name?: string;
    members?: BlockMember[];
  };
}

export function requestOrigin(req: IncomingMessage): string {
  const forwarded = req.headers["x-forwarded-proto"];
  const proto = Array.isArray(forwarded) ? forwarded[0] : forwarded || "https";
  const host = req.headers.host || "";
  return `${proto}://${host}`;
}

function hostOf(value: string): string {
  try {
    return new URL(value).host.replace(/^www\./, "").toLowerCase();
  } catch {
    return "";
  }
}

/** This site never appears in its own Block Members row. */
export function isSelfMember(member: BlockMember, origin?: string): boolean {
  const slug = (member.slug || "").toLowerCase();
  if (slug === SELF_SLUG) return true;

  const name = (member.name || "").toLowerCase().replace(/['’]/g, "");
  if (name === "apes clubhouse") return true;

  const website = (member.websiteUrl || "").toLowerCase();
  if (website.includes("apes-clubhouse")) return true;

  if (origin) {
    const theirs = hostOf(member.websiteUrl);
    const ours = hostOf(origin);
    if (theirs && ours && theirs === ours) return true;
  }

  return false;
}

export async function loadBlockMembers(origin?: string): Promise<BlockMember[]> {
  const response = await fetch(BLOCK_MEMBERS_URL, {
    headers: { Accept: "application/json" },
  });
  if (!response.ok) {
    throw new Error(`Registry responded ${response.status}`);
  }
  const data = (await response.json()) as BlockResponse;
  const members = data.block?.members ?? [];
  return members.filter((member) => member.websiteUrl && member.name && !isSelfMember(member, origin));
}
