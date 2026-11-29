import fs from "fs";
import path from "path";
import FamilyTreeApp from "@/components/FamilyTreeApp";
import {
  FAMILY_BRANCHES,
  FAMILY_MEMBERS,
  FAMILY_TITLE,
  type FamilyMember,
} from "@/data/familyData";

function attachAvailablePhotos(members: FamilyMember[]): FamilyMember[] {
  const photosDir = path.join(process.cwd(), "public", "photos");
  if (!fs.existsSync(photosDir)) return members;

  const files = fs.readdirSync(photosDir);
  const photoLookup = new Map<string, string>();
  const validExts = new Set([".jpg", ".jpeg", ".png", ".webp"]);

  for (const file of files) {
    const ext = path.extname(file).toLowerCase();
    if (!validExts.has(ext)) continue;
    const base = path.basename(file, ext);
    if (!photoLookup.has(base)) {
      photoLookup.set(base, `/photos/${file}`);
    }
  }

  return members.map((m) => ({
    ...m,
    photoUrl: photoLookup.get(m.id) ?? m.photoUrl,
  }));
}

export default function HomePage() {
  const membersWithPhotos = attachAvailablePhotos(FAMILY_MEMBERS);

  return (
    <FamilyTreeApp
      title={FAMILY_TITLE}
      branches={FAMILY_BRANCHES}
      members={membersWithPhotos}
    />
  );
}
