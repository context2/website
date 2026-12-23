import React from 'react';
import Link from '@docusaurus/Link';
import Legal from '@site/src/components/site/Legal';
import { Fill } from '@site/src/components/site/ui';

export default function Privacy() {
  return (
    <Legal title="Privacy Policy" updated="December 23, 2026"
      description="What personal information CXT2 collects for Context Gateway Cloud and this website, why, and the choices you have.">
      <p>This policy explains how <Fill>CXT2 legal entity name</Fill>, registered at <Fill>registered address</Fill> ("CXT2", "we"), handles personal information when you use Context Gateway Cloud, the console at console.cxt2.xyz, the account pages at control.cxt2.xyz and this website.</p>

      <h2>1. Two roles</h2>
      <ul>
        <li><strong>Your account.</strong> For the information about you as a user and customer, such as your name, email address and billing details, we decide how it is used.</li>
        <li><strong>Your content.</strong> For the documents, data and memories you and your agents put into the Service, we act on your instructions, as your service provider. Your organization decides what goes in and who may read it.</li>
      </ul>

      <h2>2. What we collect</h2>
      <ul>
        <li><strong>Account information:</strong> your name, email address and the identifiers of your sign-in, and when you accepted these terms.</li>
        <li><strong>Organization information:</strong> the organizations you own or belong to, your role in them, and the invitations you send or receive.</li>
        <li><strong>Customer content:</strong> the documents, metadata, access lists and memories stored in your spaces.</li>
        <li><strong>Usage counts:</strong> numbers of requests, searches, reads, writes, errors and context tokens, per organization and day. These counts do not contain content or queries.</li>
        <li><strong>Audit records:</strong> who made each request, the operation, the spaces and documents involved and the policy decision. They do not contain content, queries or tokens.</li>
        <li><strong>Billing information:</strong> your plan, invoices and payment status. Card details are collected and stored by our payment processor, not by us.</li>
        <li><strong>Messages:</strong> the service emails we send you, such as invoices, plan and usage notices and invitations, and what you write when you contact us.</li>
        <li><strong>This website:</strong> our hosting provider keeps standard server logs, such as IP address, browser and pages requested. The website does not use advertising or analytics cookies. It stores your light or dark mode choice in your browser.</li>
      </ul>

      <h2>3. How we use it</h2>
      <ul>
        <li>to provide the Service: sign you in, apply your permissions, answer your agents and show you your usage;</li>
        <li>to bill you for paid plans;</li>
        <li>to keep the Service secure, prevent abuse and investigate problems;</li>
        <li>to send service emails, which you cannot opt out of while you have an account;</li>
        <li>to meet legal obligations.</li>
      </ul>
      <p>We do not sell personal information, and we do not use customer content to advertise to anyone. <Fill>legal bases for processing, if required where you operate</Fill></p>

      <h2>4. Who we share it with</h2>
      <p>We share personal information only with service providers that help us run the Service, under contracts that limit their use of it: hosting and infrastructure, payment processing and email delivery. <Fill>list of sub-processors, or a link to it</Fill>. We may also disclose information when the law requires it, or to protect the rights and safety of our users and the Service.</p>

      <h2>5. Where it is stored</h2>
      <p><Fill>hosting regions and international transfer safeguards</Fill></p>

      <h2>6. How long we keep it</h2>
      <ul>
        <li>Account and organization information: while your account exists, and <Fill>period</Fill> after it is deleted.</li>
        <li>Customer content: until you or your organization delete it, or your account ends, as set out in the <Link to="/terms">Terms of Service</Link>.</li>
        <li>Audit records and usage counts: <Fill>retention periods</Fill>.</li>
        <li>Billing records: as long as tax and accounting law requires.</li>
      </ul>

      <h2>7. Security</h2>
      <p>The Service is built so that each organization's content is separate, every request is checked against its permissions, and audit records leave content out. Our <Link to="/security">security page</Link> explains how.</p>

      <h2>8. Your choices and rights</h2>
      <ul>
        <li>You can delete your account from your account settings.</li>
        <li>Depending on where you live, you may have the right to access, correct, delete or export your personal information, or to object to some uses. Contact us at <Fill>privacy contact email</Fill>.</li>
        <li>If your information is in content another organization stored, please contact that organization first; we will help them respond.</li>
        <li>You may also complain to your local data protection authority.</li>
      </ul>

      <h2>9. Children</h2>
      <p>The Service is for businesses and professionals and is not directed at children.</p>

      <h2>10. Changes</h2>
      <p>We will post changes to this policy here with a new date, and tell account owners about material changes in advance.</p>

      <h2>11. Contact</h2>
      <p>Privacy questions: <Fill>privacy contact email</Fill>. Postal address: <Fill>registered address</Fill>.</p>
    </Legal>
  );
}
