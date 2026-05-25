import Dashboard from "@/components/dashboard";
import { getReflections } from "@/lib/reflection-store";

export const dynamic = "force-dynamic";

export default function HomePage() {
  const initialEntries = getReflections();

  return <Dashboard initialEntries={initialEntries} />;
}
