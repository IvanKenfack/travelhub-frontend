import { PageSkeleton } from "@/components/shared/page-skeleton";

export default function ActivitiesLoading() {
  return <PageSkeleton label="Chargement des activités" blocks={5} />;
}