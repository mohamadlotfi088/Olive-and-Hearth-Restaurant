import MenuCategories from "@/components/home/MenuCategories";
import AboutSection from "@/components/home/AboutSection";
import BranchesPreview from "@/components/home/BranchesPreview";

// اسلایدر بالای صفحه حالا در layout است و در همه‌ی صفحه‌ها دیده می‌شود.
export default function HomePage() {
  return (
    <>
      <MenuCategories />
      <AboutSection />
      <BranchesPreview />
    </>
  );
}
