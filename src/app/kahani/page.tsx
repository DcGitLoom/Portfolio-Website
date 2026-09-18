import { KahaniPage } from "@/components/kahani/KahaniPage";
import { LanguageGate } from "@/components/kahani/LanguageGate";

export default function Page() {
  return (
    <LanguageGate>
      <KahaniPage />
    </LanguageGate>
  );
}
