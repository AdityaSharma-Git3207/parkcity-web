import type { Metadata } from "next";
import Link from "next/link";
import { content } from "@/lib/content";
import { LegalPage } from "@/components/sections/LegalPage";

export const metadata: Metadata = {
  title: content.legal.privacy.title,
  description: content.legal.privacy.description,
  alternates: { canonical: "/privacy" },
};

// Legal text: keep the wording exactly as supplied.
export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy">
      <p>Last updated: 30 December 2026</p>
      <p>ParkCity helps you find parking, check in when you park, and list parking spaces you own. ParkCity is a product of OMNYKAA LLP, No 622, 4th Main, OMBR Layout, 6th B Cross, Banaswadi, Bangalore 560043 (&quot;ParkCity&quot;, &quot;we&quot;, &quot;us&quot;). This policy covers the ParkCity Android app, its backend service and the website park-city.in.</p>
      <p>Questions or requests: <a href="mailto:support@park-city.in">support@park-city.in</a>.</p>

      <h2>What we collect and why</h2>
      <p><strong>Account details.</strong> When you sign in with Google we receive your name and email address. We use them to create and secure your account. You can add an address and a profile photo. Both are optional.</p>
      <p><strong>Vehicle numbers.</strong> We store the registration numbers you add so your account is linked to the right vehicles.</p>
      <p><strong>Location.</strong> With your permission, and only while you use the app, we use your precise or approximate location to show parking near you, to confirm you are close to a spot when you check in, and to check that a photo for an ownership claim was taken near the spot. Your coordinates are sent to our server for that request and are not saved to your account. If you list a parking space, the location you choose for it is saved as part of the listing. You can refuse location access and search by place name instead.</p>
      <p><strong>Parking activity.</strong> We store your check-ins and check-outs with the spot, time, duration and estimated cost, your saved spots, your ratings and comments, and which spots you opened or navigated to. We use this for your history and spending summary, and to show owners total views and navigations for their spot. Owners do not see who you are.</p>
      <p><strong>Listings, claims and reports.</strong> If you list or claim a parking space, we store its details and photos and, for claims, the business name, owner name and contact you enter. If you report a problem, we store your report and any photo you attach. We use these to review and correct parking information.</p>
      <p><strong>Messages and waitlist.</strong> If you email us or join the waitlist, we keep your email address and message so we can reply or tell you when the app is available.</p>
      <p><strong>Technical data.</strong> Our servers and providers process your IP address and basic request details to run and protect the service.</p>
      <p>The app uses the camera only when you take a photo or scan a ParkCity QR code. Your recent place searches and notification inbox stay on your phone. The app has no advertising or analytics software, and we do not sell your data.</p>

      <h2>Permission and consent</h2>
      <p>We use your data to provide the service you ask for, with your consent. You can withdraw consent at any time by turning off a permission in Android settings, deleting your account, or emailing us. Some features stop working without the data they need.</p>

      <h2>What other people can see</h2>
      <p>If someone signed in to ParkCity scans your profile QR code, they see your name, your profile photo and the month you joined. Approved listings, including their photos, are visible to other users. Other users are never shown your email, address, vehicles or parking history.</p>

      <h2>Who processes data for us</h2>
      <ul>
        <li><strong>Supabase</strong>: sign-in, database and file storage.</li>
        <li><strong>Amazon Web Services</strong>: hosting for our server.</li>
        <li><strong>Google</strong>: Google Sign-In, and Google Maps Platform for place search, nearby parking and street photos. Your search text and the location you search are sent to Google. See the <a href="https://policies.google.com/privacy" rel="noopener">Google Privacy Policy</a>.</li>
        <li><strong>Expo</strong>: delivery of app updates.</li>
      </ul>
      <p>These providers may process data outside India. We also disclose data when the law requires it.</p>

      <h2>Security</h2>
      <p>Data is encrypted in transit using HTTPS, and our server checks who you are before it returns account data. No system is perfectly secure. If a breach affects your data, we will notify you and the authorities as the law requires.</p>

      <h2>How long we keep it</h2>
      <p>We keep your account data until you delete your account. Copies in database backups expire within 30 days after that. We keep waitlist emails until the app launches in your area or you ask us to remove you.</p>

      <h2>Your choices and rights</h2>
      <ul>
        <li><strong>Access:</strong> in the app, open Profile, then Privacy &amp; legal, then Download My Data.</li>
        <li><strong>Correction:</strong> edit your profile in the app or email us.</li>
        <li><strong>Deletion:</strong> open Profile, then Privacy &amp; legal, then Delete My Account, or follow the steps on our <Link href="/delete-account">account deletion page</Link>.</li>
        <li><strong>Nomination:</strong> you can email us to name someone who may exercise your rights if you die or cannot act for yourself.</li>
        <li><strong>Complaint:</strong> contact our Grievance Officer below. If you are not satisfied, you can complain to the Data Protection Board of India.</li>
      </ul>

      <h2>Children</h2>
      <p>ParkCity is for people aged 18 and over. We do not knowingly collect data from anyone under 18. If you believe a child has given us data, email us and we will delete it.</p>

      <h2>Grievance Officer</h2>
      <p>
        Manav Nayak<br />
        OMNYKAA LLP, No 622, 4th Main, OMBR Layout, 6th B Cross, Banaswadi, Bangalore 560043<br />
        <a href="mailto:support@park-city.in">support@park-city.in</a>
      </p>
      <p>We acknowledge complaints within 24 hours and resolve them within 7 days.</p>

      <h2>Changes</h2>
      <p>If we change this policy, we will update this page and its date, and tell you in the app about important changes.</p>
    </LegalPage>
  );
}
