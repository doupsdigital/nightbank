import { HomePage } from "@/components/HomePage";
import { ProjectGallery } from "@/components/variants/ProjectGallery";
import { templateMetadata } from "@/content/templates";

export const metadata = templateMetadata("project-gallery");

export default function ProjectGalleryPage() {
  return <HomePage people={<ProjectGallery />} />;
}
