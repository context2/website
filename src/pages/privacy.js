import React from 'react';
import Link from '@docusaurus/Link';
import Legal from '@site/src/components/site/Legal';

const summary = {
  margin: '0 0 var(--s-4)',
  padding: 'var(--cell)',
  border: '1px solid var(--c-line)',
  borderRadius: 'var(--r-chip)',
  background: 'var(--c-subtle)',
};

const LEGAL = <a href="mailto:legal@cxt2.xyz">legal@cxt2.xyz</a>;

export default function Privacy() {
  return (
    <Legal title="Privacy Policy" updated="December 25, 2026"
      description="What personal information CXT2 collects for Context Gateway Cloud and this website, why, and the choices you have.">
      <aside style={summary} aria-label="Summary">
        <p><strong>In short.</strong> This policy explains what personal information CXT2 handles for Context Gateway Cloud and this website. The main points:</p>
        <ul>
          <li>We collect what we need to run the Service: your account, your organizations, billing and usage records.</li>
          <li>Your organization's content is used only to provide the Service to you. It is never sold, and never used to train models for anyone else.</li>
          <li>Card details are held by our payment processor, not by us.</li>
          <li>This website uses no analytics and no advertising. It does not set tracking cookies.</li>
          <li>You can access, correct, export or delete your information. Email {LEGAL}.</li>
        </ul>
      </aside>

      <p>This policy explains how CXT2 ("CXT2", "we") handles personal information when you use Context Gateway Cloud, the console at console.cxt2.xyz, the account pages at control.cxt2.xyz and this website. Together, these are the "Service". Words such as "Customer Content" have the meaning given in our <Link to="/terms">Terms of Service</Link>.</p>

      <h2>1. Who we are and our two roles</h2>
      <ul>
        <li><strong>Your account and billing.</strong> For information about you as a user and customer, such as your name, email address, organizations and billing details, we decide how it is used. We are the controller of this information.</li>
        <li><strong>Your content.</strong> For the documents, memories, skills, queries and answers that you and your agents put into the Service, we act only on the instructions of the organization that owns them. The organization is the controller, and we are its processor or service provider. The organization decides what goes in and who may read it.</li>
      </ul>

      <h2>2. What we collect</h2>
      <ul>
        <li><strong>Account information:</strong> your name, email address, and the identifiers of your sign-in. You sign in through an identity provider that we operate as part of the Service. It holds your password in a protected form, and we never see the password itself.</li>
        <li><strong>Organization and membership information:</strong> the organizations you own or belong to, your role in each, the groups you are in, and the invitations you send or receive.</li>
        <li><strong>Billing information:</strong> your plan, invoices, payment status and billing address. Card details are collected and stored by our payment processor, Stripe. We do not store full card numbers.</li>
        <li><strong>Customer Content:</strong> the documents and their metadata and access lists, the memories your agents keep, the skills your organization publishes, and the queries and answers that you and your agents send through the Service.</li>
        <li><strong>Usage and audit records:</strong> who made each request, a person or an agent and the person it acted for, when, the operation, the spaces and documents involved, the policy decision and the outcome. We also keep counts of requests, searches and context tokens per organization and day. Audit records and usage counts do not contain the content of documents, the words of queries or access tokens.</li>
        <li><strong>Technical information:</strong> IP address, browser and device type, and the request details that servers log in the normal course. The console and account pages use cookies and browser storage that are strictly needed to keep you signed in.</li>
        <li><strong>Messages:</strong> the service emails we send you, such as invitations, invoices and plan and usage notices, and what you write when you contact us.</li>
        <li><strong>This website:</strong> our hosting provider keeps standard server logs, such as IP address, browser and pages requested. The website does not use analytics, advertising or tracking of any kind. The site search runs in your browser, so your searches on this website are not sent to us.</li>
      </ul>

      <h2>3. Why we use it</h2>
      <p>We use personal information only for these purposes. Where the law asks for a legal basis, it is shown in brackets.</p>
      <ul>
        <li>To provide the Service: sign you in, apply your permissions, answer your agents and show you your usage (to perform our contract with you).</li>
        <li>To bill for paid plans and keep accounting records (to perform our contract, and to meet legal obligations).</li>
        <li>To keep the Service secure, prevent abuse and investigate problems (our legitimate interest in a safe and reliable Service).</li>
        <li>To answer your questions and give support (to perform our contract, or our legitimate interest in helping you).</li>
        <li>To send service emails, such as invitations, invoices and plan notices. You cannot opt out of these while you have an account (to perform our contract).</li>
        <li>To meet legal obligations, such as tax rules or a lawful request from an authority (legal obligation).</li>
        <li>To improve the Service, using aggregated usage counts only, never Customer Content (our legitimate interest in improving the Service).</li>
        <li>For anything else, only with your consent where the law requires it. You can withdraw consent at any time.</li>
      </ul>
      <p>We do not sell personal information, and we do not use it to advertise to anyone.</p>

      <h2>4. How Customer Content is used</h2>
      <ul>
        <li>Customer Content is used only to provide the Service to the organization that owns it, and to keep it secure and support it.</li>
        <li>It is never sold, and never used to train models for anyone else.</li>
        <li>The Service indexes and searches Customer Content with models that run as part of the Service, so that it can find the right passages.</li>
        <li>Who may read it is decided by the organization's groups and grants. Each organization is kept separate from every other.</li>
      </ul>

      <h2>5. Who we share it with</h2>
      <p>We share personal information only as needed to run the Service, and only with providers bound by agreements that limit their use of it:</p>
      <ul>
        <li>infrastructure and hosting providers, which run the servers and storage the Service uses;</li>
        <li>our payment processor, Stripe, which handles payments and card details;</li>
        <li>an email delivery provider, which sends service emails.</li>
      </ul>
      <p>We may also disclose information when the law requires it, or when it is needed to protect the rights and safety of our users, the public or the Service. If the Service is sold or merged into another business, personal information may pass to the new owner, and we will tell you before it does.</p>

      <h2>6. International transfers</h2>
      <p>Your information may be processed in the countries where we and our providers operate. Where the law requires it, we use appropriate safeguards for these transfers, such as standard contractual clauses.</p>

      <h2>7. How long we keep it</h2>
      <ul>
        <li><strong>Account and organization information:</strong> while your account exists, and for a limited time after it is deleted when we need it for legal, billing or security reasons.</li>
        <li><strong>Customer Content:</strong> until you or your organization delete it, or the account ends. Deletion you start in the console or your account settings takes effect at once. If your account ends for another reason, there is a 30 day window to export the content before it is deleted. Copies in backups are removed as those backups roll off, within a short period.</li>
        <li><strong>Audit records:</strong> for a limited period, and deleted together with the organization.</li>
        <li><strong>Usage counts:</strong> while the organization exists.</li>
        <li><strong>Billing records:</strong> as long as tax and accounting law requires.</li>
        <li><strong>Website server logs:</strong> for the short period our hosting provider keeps them.</li>
      </ul>

      <h2>8. Your rights</h2>
      <p>Depending on where you live, you may have the right to:</p>
      <ul>
        <li>access the personal information we hold about you, and get a copy of it;</li>
        <li>correct information that is wrong or incomplete;</li>
        <li>delete your information;</li>
        <li>export it in a common format;</li>
        <li>object to some uses of it, or ask us to restrict them;</li>
        <li>withdraw consent you have given, at any time;</li>
        <li>complain to a data protection supervisory authority.</li>
      </ul>
      <p>You can change your name and email, and delete your account, on the account pages at control.cxt2.xyz. See <Link to="/docs/use/profile-and-organizations">Your profile and organizations</Link>. For any other request, email {LEGAL}. We may need to confirm who you are before we act, and we will answer within the time the law sets.</p>
      <p>If your information is in Customer Content that an organization stored, such as a document, please contact that organization's admin first. They control that content, and we will help them respond.</p>

      <h2>9. Security</h2>
      <p>We protect personal information with measures that match how the Service is built:</p>
      <ul>
        <li>data is sent over HTTPS;</li>
        <li>each organization is kept separate from every other, and that boundary is always enforced;</li>
        <li>read and write grants decide who sees what, by group, person or agent;</li>
        <li>a secret-masking check runs on every answer;</li>
        <li>skills are scanned before they are served;</li>
        <li>every request is recorded in an audit log, without its content.</li>
      </ul>
      <p>Whether stored data is encrypted on disk depends on the infrastructure it runs on. No system is perfectly secure, and we cannot guarantee that information will never be accessed without permission. You help keep your organization safe by keeping tokens and sign-in details secret, and by setting groups and grants correctly. If you think your account or a token has been compromised, email <a href="mailto:support@cxt2.xyz">support@cxt2.xyz</a>. Our <Link to="/security">security page</Link> explains how the Service protects your content.</p>

      <h2>10. Children</h2>
      <p>The Service is for businesses and professionals. It is not meant for anyone under 18, and we do not knowingly collect information about them. If you believe a person under 18 has given us personal information, email {LEGAL} and we will delete it.</p>

      <h2>11. Cookies and browser storage</h2>
      <ul>
        <li><strong>Console and account pages:</strong> use cookies and browser storage that are strictly needed to sign you in and keep you signed in. They are not used for tracking or advertising, and they cannot be turned off while you use the Service.</li>
        <li><strong>This website:</strong> sets no cookies. It saves a few preferences in your browser's local storage, such as your light or dark mode choice. They stay on your device and are not sent to us.</li>
      </ul>

      <h2>12. Changes to this policy</h2>
      <p>We may update this policy. We will post the new version here with a new date, and tell account owners about material changes in advance, on the account pages or by email.</p>

      <h2>13. Contact</h2>
      <p>For privacy questions and requests, email {LEGAL}. For help with your account, email <a href="mailto:support@cxt2.xyz">support@cxt2.xyz</a>. All the ways to reach us are on the <Link to="/contact">contact page</Link>.</p>
    </Legal>
  );
}
