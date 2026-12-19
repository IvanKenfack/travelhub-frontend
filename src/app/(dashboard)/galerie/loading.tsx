import { PageSkeleton } from "@/components/shared/page-skeleton";

export default function GalleryLoading() {
  return <PageSkeleton label="Chargement de la galerie" blocks={10} grid />;
}