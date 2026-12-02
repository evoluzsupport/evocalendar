import LegalPage from '@/components/LegalPage';
import { FOOTER_LINKS } from '@/components/SiteFooter';

export const metadata = { title: 'Terms of Service · OneCalendar', description: 'The terms for using OneCalendar.' };

export default function Terms() {
  return (
    <LegalPage title="Terms of Service" intro="These terms apply when you use OneCalendar, operated by Evoluz. By signing in or using the service you agree to them. If you do not agree, please do not use OneCalendar.">
      <h2>1. The service</h2>
      <p>OneCalendar shows meetings from your connected calendar accounts in one read-only view and lets you share that view with others.</p>

      <h2>2. Your account</h2>
      <p>You sign in with a Zoho account. You are responsible for keeping your accounts, passwords and devices secure, and for activity that happens through your OneCalendar sign-in. You must be at least 18 years old.</p>

      <h2>3. Connected accounts</h2>
      <p>Connect only accounts and calendars that you own or are authorised to use, including any permission your employer or organisation requires. Your use of each calendar provider remains subject to that provider’s own terms.</p>

      <h2>4. Sharing</h2>
      <p>You decide who you share with and are responsible for having the right to share that information, including details about other people in your meetings. A share link works for anyone who has it until it expires and cannot be cancelled individually from OneCalendar.</p>

      <h2>5. Acceptable use</h2>
      <p>Do not use OneCalendar to break the law, access data without permission, interfere with or overload the service, attempt to get around its security, or collect information about other users beyond what the sharing features are meant for.</p>

      <h2>6. Availability and accuracy</h2>
      <p>OneCalendar depends on third-party providers. Meetings may be delayed, incomplete or shown incorrectly, and the service may change or be unavailable. Check your original calendar for anything important.</p>

      <h2>7. Ownership</h2>
      <p>Your calendar data remains yours. You give us permission to access and process it only as needed to provide the service. The OneCalendar software, name and logo belong to Evoluz or its licensors. Other product names and logos belong to their owners; OneCalendar is not endorsed by them.</p>

      <h2>8. Ending use</h2>
      <p>You may stop using OneCalendar and disconnect your accounts at any time. We may suspend or end access if these terms are broken or to protect the service or its users.</p>

      <h2>9. Disclaimer</h2>
      <p>To the extent permitted by law, the service is provided “as is” and “as available”, without warranties of any kind.</p>

      <h2>10. Limitation of liability</h2>
      <p>To the extent permitted by law, Evoluz is not liable for indirect or consequential losses, lost profits, lost data or missed meetings arising from your use of the service. Nothing in these terms limits rights or liability that cannot legally be limited.</p>

      <h2>11. Privacy</h2>
      <p>Our <a href={FOOTER_LINKS.privacy}>Privacy Policy</a> explains how we handle your information.</p>

      <h2>12. Changes and contact</h2>
      <p>We may update these terms and will change the date above when we do. Continuing to use OneCalendar after a change means you accept the updated terms. For questions, contact Evoluz through <a href={FOOTER_LINKS.home}>evoluz.tech</a>.</p>
    </LegalPage>
  );
}
