import { Metadata } from "next";
import InvitationClient, {
  GuestData,
  RsvpItem,
  FamilyData,
} from "@/app/components/InvitationClient";
import { GuestData, RsvpItem, FamilyData } from "@/app/types/invitation";

interface PageProps {
  params: Promise<{ slug: string }>;
}

async function fetchInvitationData(slug: string): Promise<{
  guest: GuestData;
  rsvps: RsvpItem[];
  family: FamilyData;
}> {
  const scriptUrl = process.env.NEXT_PUBLIC_APPS_SCRIPT_URL;
  const fallbackGuest: GuestData = {
    slug,
    name: "Tamu Kehormatan",
  };
  const fallbackFamily: FamilyData = {
    groomFamily: [],
    brideFamily: [],
  };

  if (!scriptUrl) {
    return { guest: fallbackGuest, rsvps: [], family: fallbackFamily };
  }

  try {
    const res = await fetch(`${scriptUrl}?slug=${encodeURIComponent(slug)}`, {
      cache: "no-store",
    });

    if (!res.ok) {
      return { guest: fallbackGuest, rsvps: [], family: fallbackFamily };
    }

    const data = await res.json();
    return {
      guest: data.guest || fallbackGuest,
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
  } catch (error) {
    console.error("Gagal mengambil data dari Google Apps Script:", error);
    return { guest: fallbackGuest, rsvps: [], family: fallbackFamily };
  }
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const { guest } = await fetchInvitationData(slug);

  return {
    title: `The Wedding of Rifki & Tuti — Untuk ${guest.name}`,
    description: `Kepada Yth. ${guest.name}, kami mengundang Anda untuk hadir di acara pernikahan Rifki & Tuti (8–9 Januari 2027).`,
  };
}

export default async function GuestInvitationPage({ params }: PageProps) {
  const { slug } = await params;
  const { guest, rsvps, family } = await fetchInvitationData(slug);

  return (
    <InvitationClient
      guest={guest}
      initialRsvps={rsvps}
      family={family}
    />
  );
}