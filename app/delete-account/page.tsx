import type { Metadata } from "next";
import Link from "next/link";
import { content } from "@/lib/content";
import { LegalPage } from "@/components/sections/LegalPage";

export const metadata: Metadata = {
  title: content.legal.deleteAccount.title,
  description: content.legal.deleteAccount.description,
  alternates: { canonical: "/delete-account" },
};

// Legal text: keep the wording exactly as supplied.
export default function DeleteAccountPage() {
  return (
    <LegalPage title="Delete your ParkCity account">
      <p>You can delete your ParkCity account and its data at any time. ParkCity is a product of OMNYKAA LLP.</p>

      <h2>In the app</h2>
      <ol>
        <li>Open ParkCity and go to <strong>Profile</strong>.</li>
        <li>Tap <strong>Privacy &amp; legal</strong>.</li>
        <li>Tap <strong>Delete My Account</strong> and confirm.</li>
      </ol>
      <p>Deletion happens straight away.</p>

      <h2>Without the app</h2>
      <p>Email <a href="mailto:support@park-city.in?subject=Delete%20my%20ParkCity%20account">support@park-city.in</a> from the address you signed in with, using the subject &quot;Delete my ParkCity account&quot;. We will delete the account and confirm by email within 7 days.</p>

      <h2>What is deleted</h2>
      <p>Your profile, email, address, vehicles, profile photo, parking history, saved spots, ratings, viewed and navigated spots, listing and claim submissions, and the photos you uploaded.</p>

      <h2>What is kept</h2>
      <ul>
        <li>Reports you sent about a parking spot, and records that an offer was redeemed, are kept without your account or photos, so corrections to parking information are not lost.</li>
        <li>Details of a parking space may remain without a link to you.</li>
        <li>Copies in database backups expire within 30 days.</li>
      </ul>
      <p>See our <Link href="/privacy">Privacy Policy</Link> for more.</p>
    </LegalPage>
  );
}
