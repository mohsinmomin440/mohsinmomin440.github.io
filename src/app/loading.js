import SectionSkeleton from "@/components/ui/SectionSkeleton";

export default function Loading() {
  return (
    <div className="flex min-h-screen flex-col bg-[#F8FAFC]">
      <SectionSkeleton variant="home" />
    </div>
  );
}
