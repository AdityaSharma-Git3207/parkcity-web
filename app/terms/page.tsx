import type { Metadata } from "next";
import Link from "next/link";
import { content } from "@/lib/content";
import { LegalPage } from "@/components/sections/LegalPage";

export const metadata: Metadata = {
  title: content.legal.terms.title,
  description: content.legal.terms.description,
  alternates: { canonical: "/terms" },
};

// Legal text: keep the wording exactly as supplied.
export default function TermsPage() {
  return (
    <LegalPage title="Terms and Conditions">
      <p>Last updated: 30 December 2026</p>
      <p>These terms are an agreement between you and OMNYKAA LLP, No 622, 4th Main, OMBR Layout, 6th B Cross, Banaswadi, Bangalore 560043 (&quot;ParkCity&quot;, &quot;we&quot;, &quot;us&quot;). They cover the ParkCity Android app and the website park-city.in. By creating an account or using ParkCity you accept these terms and our <Link href="/privacy">Privacy Policy</Link>. If you do not accept them, please do not use ParkCity.</p>

      <h2>1. Who can use ParkCity</h2>
      <p>You must be at least 18 and able to enter into a contract. Give accurate information, keep your account secure, and use only your own account. You are responsible for what happens through it.</p>

      <h2>2. What ParkCity does</h2>
      <p>ParkCity shows information about parking spaces, opens directions in Google Maps, and lets you check in, save spots, keep a parking history and list spaces you own.</p>
      <p>ParkCity is an information service. We do not own, run or guard the parking spaces shown, unless a listing clearly says so.</p>
      <ul>
        <li><strong>No reservation.</strong> Checking in records that you have parked. It does not book or hold a space.</li>
        <li><strong>Information can be wrong or out of date.</strong> Prices, hours, availability and other details come from owners, users, our own checks and Google. Always follow the signs and staff at the location.</li>
        <li><strong>Verification labels</strong> tell you how details were checked, for example at the location by our team or from the owner. They describe that check. They do not guarantee price, safety, legality or that a space is free.</li>
        <li><strong>Estimated costs</strong> are calculated from the listed price and your time. They are not a bill.</li>
      </ul>

      <h2>3. Payments</h2>
      <p>ParkCity is free for drivers and does not process payments in the app. You pay for parking directly to the operator, and that arrangement, including refunds, is between you and them. If we introduce paid features, we will show the price and terms before you pay.</p>

      <h2>4. Parking and driving</h2>
      <p>You are responsible for your vehicle, for parking legally and for following traffic rules and posted restrictions. Do not use the app while driving.</p>

      <h2>5. Listing or claiming a parking space</h2>
      <p>When you list or claim a space, you confirm that:</p>
      <ul>
        <li>you own it or have permission from the owner to list it;</li>
        <li>the details and photos are accurate, are yours to use, and will be kept up to date;</li>
        <li>offering parking there is allowed, and you hold any permission or licence you need;</li>
        <li>you are responsible for the space, its safety and your dealings with drivers.</li>
      </ul>
      <p>We review listings and claims, and may ask for proof, decline them, change their label or remove them.</p>

      <h2>6. Your content</h2>
      <p>You keep ownership of the photos, listings, ratings, comments and reports you submit. You give us a non-exclusive, royalty-free, worldwide licence to host, copy, resize, display and share them in order to run, improve and promote ParkCity. The licence ends when the content is deleted, except for corrections to parking information, which we may keep without linking them to you.</p>

      <h2>7. What you must not do</h2>
      <p>Do not use ParkCity to post, share or do anything that:</p>
      <ul>
        <li>is false, misleading, or pretends to be another person or business;</li>
        <li>is obscene, harassing, hateful, threatening, defamatory, or harmful to children;</li>
        <li>invades someone&apos;s privacy, for example by showing people or private homes without permission;</li>
        <li>infringes copyright, trademarks or other rights;</li>
        <li>threatens the safety, unity or security of India, or breaks any law;</li>
        <li>contains malware, disrupts the service, or tries to get around security or usage limits;</li>
        <li>copies our data in bulk or uses automated tools to access the service without our written permission;</li>
        <li>fakes check-ins, ratings, reports or availability.</li>
      </ul>
      <p>We may remove content and suspend or close accounts that break these terms. Where reasonable, we will tell you why.</p>

      <h2>8. Reporting content</h2>
      <p>You can report a parking spot from its page in the app and report a profile from the profile screen. You can also email <a href="mailto:support@park-city.in">support@park-city.in</a> with a link or description and the reason.</p>

      <h2>9. Offers and sponsored spots</h2>
      <p>Offers shown in ParkCity are provided by the business named in them and follow that business&apos;s conditions. Sponsored spots are labelled.</p>

      <h2>10. Google Maps and other services</h2>
      <p>ParkCity uses Google Maps features and content. By using them you also accept the <a href="https://www.google.com/help/terms_maps" rel="noopener">Google Maps Additional Terms of Service</a> and the <a href="https://policies.google.com/privacy" rel="noopener">Google Privacy Policy</a>. Other services you open from ParkCity have their own terms, and we are not responsible for them.</p>

      <h2>11. Our rights</h2>
      <p>The ParkCity name, logo, design and software belong to us or our licensors. We give you a personal, non-transferable right to use the app while you follow these terms.</p>

      <h2>12. Changes and availability</h2>
      <p>We may update, limit or stop any part of ParkCity. We do not promise that it will always be available or free of errors.</p>

      <h2>13. Ending your use</h2>
      <p>You can stop using ParkCity and <Link href="/delete-account">delete your account</Link> at any time. Sections that by their nature should continue, including 6, 11, 14, 15 and 16, continue afterwards.</p>

      <h2>14. Our responsibility to you</h2>
      <p>ParkCity is provided &quot;as is&quot; as far as the law allows. As far as the law allows, we are not responsible for:</p>
      <ul>
        <li>theft, loss or damage to a vehicle or its contents, or injury, at a parking space;</li>
        <li>fines, towing or clamping;</li>
        <li>the acts of owners, operators or other users;</li>
        <li>loss caused by inaccurate prices, hours or availability;</li>
        <li>indirect or consequential loss.</li>
      </ul>
      <p>As far as the law allows, our total liability to you for any claim about ParkCity is limited to ₹1,000 or the amount you paid us in the previous 12 months, whichever is higher.</p>
      <p>Nothing in these terms limits liability that cannot be limited by law, or your rights as a consumer.</p>

      <h2>15. If your actions cause a claim</h2>
      <p>If someone makes a claim against us because of content you posted, a space you listed, or your breach of these terms or the law, you agree to cover our reasonable losses from that claim.</p>

      <h2>16. Law and disputes</h2>
      <p>Indian law applies. Please contact us first so we can try to resolve the problem. The courts in Bengaluru have jurisdiction, except where consumer law lets you bring a case elsewhere.</p>

      <h2>17. Changes to these terms</h2>
      <p>We may update these terms. We will change the date above and tell you in the app about important changes before they apply. If you keep using ParkCity after that, the new terms apply.</p>

      <h2>18. Contact and Grievance Officer</h2>
      <p>
        Manav Nayak, Grievance Officer<br />
        OMNYKAA LLP, No 622, 4th Main, OMBR Layout, 6th B Cross, Banaswadi, Bangalore 560043<br />
        <a href="mailto:support@park-city.in">support@park-city.in</a>
      </p>
      <p>We acknowledge complaints within 24 hours and resolve them within 7 days. Some urgent content complaints are handled faster, as the law requires.</p>
    </LegalPage>
  );
}
