import IDE from "@/components/IDE";
import { profile } from "@/lib/data";
import { getContributions } from "@/lib/github";

export default async function Page() {
  return <IDE days={await getContributions(profile.github)} />;
}
