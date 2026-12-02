import LegalPage from '@/components/LegalPage';
import { FOOTER_LINKS } from '@/components/SiteFooter';

export const metadata = { title: 'Privacy Policy · OneCalendar', description: 'How OneCalendar collects, uses and protects your data.' };

export default function PrivacyPolicy() {
  return (
    <LegalPage title="Privacy Policy" intro="OneCalendar, operated by Evoluz, shows the meetings from your connected email and calendar accounts in one place. This policy explains what we collect, why, and the choices you have.">
      <h2>1. Information we collect</h2>
      <ul>
        <li><b>Your profile.</b> When you sign in with Zoho we receive your name, email address and Zoho account identifier.</li>
        <li><b>Connected accounts.</b> The account email or calendar name, and what is needed to read the calendar: access and refresh tokens (Google, Microsoft, Zoho), an app password or mailbox password (Yahoo, Apple, Hostinger and other CalDAV mailboxes), or an iCloud Public Calendar link.</li>
        <li><b>Calendar data.</b> Calendar names and meeting details such as title, date, time and location.</li>
        <li><b>Settings and sharing.</b> Your preferences, and who you have chosen to share your calendar with.</li>
        <li><b>Team directory.</b> Where OneCalendar is linked to an organisation’s user list, names, email addresses, departments and profile pictures from that list, so you can pick people to share with.</li>
      </ul>

      <h2>2. How we use it</h2>
      <p>We use this information only to sign you in, show your meetings, provide the sharing features you choose to use, and keep the service working and secure. We do not sell your information, use it for advertising, or use your calendar data to train artificial intelligence models.</p>

      <h2>3. Calendar access is read-only</h2>
      <p>OneCalendar reads your calendars. It does not create, change or delete your meetings and does not read your email messages. Meetings are fetched from your provider when you view them; we do not keep a copy of your meetings in our database.</p>

      <h2>4. Google user data</h2>
      <p>OneCalendar’s use and transfer of information received from Google APIs follows the <a href="https://developers.google.com/terms/api-services-user-data-policy" target="_blank" rel="noreferrer">Google API Services User Data Policy</a>, including the Limited Use requirements. Google Calendar data is used only to display your calendar to you and to the people you choose to share it with.</p>

      <h2>5. Sharing your calendar</h2>
      <ul>
        <li><b>With people.</b> Recipients can view your calendar with full details or as “busy only”, as you choose. You can change or remove their access at any time.</li>
        <li><b>With a link.</b> Anyone who has a share link can see the full meeting details of the accounts included, until the link expires (1 to 90 days). A single link cannot be cancelled before it expires, including by disconnecting the account in OneCalendar, so send it only to people you trust. To cut off access sooner, revoke OneCalendar’s access or the password or public link at your calendar provider.</li>
      </ul>

      <h2>6. Service providers</h2>
      <p>We rely on providers to run OneCalendar, including Vercel (hosting) and Supabase (database). Your calendar providers (such as Google, Microsoft, Zoho, Yahoo and Apple) process your data under their own privacy policies. These providers may process data outside your country. We may also disclose information if the law requires it.</p>

      <h2>7. Storage and security</h2>
      <p>Connections use HTTPS. App passwords, mailbox passwords and iCloud calendar links are encrypted before they are stored. Access to our database is restricted to the OneCalendar server. No system is completely secure, so we cannot guarantee absolute security.</p>

      <h2>8. Cookies and browser storage</h2>
      <p>We use cookies that are necessary to keep you signed in and to complete account connections. Your browser also stores display preferences, such as calendar colours and which shared calendars are shown. We do not use advertising cookies.</p>

      <h2>9. Keeping and deleting data</h2>
      <p>Disconnecting an account under Integration removes its stored credentials and removes it from calendars you shared with people. Share links already created keep working as described in section 5. We keep your profile and settings until you ask us to delete them. You can also remove OneCalendar’s access from your Google, Microsoft, Zoho, Yahoo or Apple account security settings at any time.</p>

      <h2>10. Your rights</h2>
      <p>Depending on where you live, you may ask to access, correct, export or delete your personal information, or object to how it is used. Contact us using the details below.</p>

      <h2>11. Children</h2>
      <p>OneCalendar is not intended for children under 18.</p>

      <h2>12. Changes and contact</h2>
      <p>We may update this policy and will change the date above when we do. For questions or requests, contact Evoluz through <a href={FOOTER_LINKS.home}>evoluz.tech</a>.</p>
    </LegalPage>
  );
}
