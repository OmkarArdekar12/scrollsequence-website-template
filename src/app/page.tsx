import fs from "fs";
import path from "path";
import TourExperience from "@/components/TourExperience";
import { intro, content, outro } from "@/data/content";
import { naturalSort, buildSlides } from "@/lib/utils";
import { seo } from "@/data/seo";

const IMAGE_EXTENSIONS = [".jpg", ".jpeg", ".png", ".webp", ".avif", ".gif"];

function getImages(): string[] {
  const dir = path.join(process.cwd(), "public", "images");
  try {
    const files = fs
      .readdirSync(dir)
      .filter((f) => IMAGE_EXTENSIONS.includes(path.extname(f).toLowerCase()))
      .sort(naturalSort);
    return files.map((f) => `/images/${f}`);
  } catch {
    return [];
  }
}

export default function Page() {
  const images = getImages();
  const slides = buildSlides(images, intro, content, outro);

  return <TourExperience slides={slides} siteName={seo.siteName} />;
}

export const dynamic = "force-dynamic";
