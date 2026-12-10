import InvitationClient, {
  RsvpItem,
  FamilyData,
} from "@/app/components/InvitationClient";
import { GuestData, RsvpItem, FamilyData } from "@/app/types/invitation";

async function fetchDefaultData(): Promise<{
  rsvps: RsvpItem[];
  family: FamilyData;
}> {
  const scriptUrl = process.env.NEXT_PUBLIC_APPS_SCRIPT_URL;
  const fallbackFamily: FamilyData = { groomFamily: [], brideFamily: [] };

  if (!scriptUrl) return { rsvps: [], family: fallbackFamily };

  try {
    const res = await fetch(scriptUrl, { cache: "no-store" });
    if (!res.ok) return { rsvps: [], family: fallbackFamily };
    const data = await res.json();
    return {
      rsvps: Array.isArray(data.rsvps) ? data.rsvps : [],
      family: {
        groomFamily: Array.isArray(data.family?.groomFamily)
          ? data.family.groomFamily
          : [],
        brideFamily: Array.isArray(data.family?.brideFamily)
          ? data.family.brideFamily
          : [],
      },
    };
  } catch {
    return { rsvps: [], family: fallbackFamily };
  }
}

export default async function Home() {
  const { rsvps, family } = await fetchDefaultData();

  return (
    <InvitationClient
      guest={{ slug: "general", name: "Tamu Kehormatan" }}
      initialRsvps={rsvps}
      family={family}
    />
  );
}