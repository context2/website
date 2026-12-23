import React from 'react';
import Link from '@docusaurus/Link';
import Legal from '@site/src/components/site/Legal';
import { Fill } from '@site/src/components/site/ui';

export default function Terms() {
  return (
    <Legal title="Terms of Service" updated="December 23, 2026"
      description="The terms that apply when you use Context Gateway Cloud and the CXT2 website.">
      <p>These terms are an agreement between you and <Fill>CXT2 legal entity name</Fill>, registered at <Fill>registered address</Fill> under number <Fill>company registration number</Fill> ("CXT2", "we", "us"). They apply when you create an account for, or use, Context Gateway Cloud, the console at console.cxt2.xyz, the account pages at control.cxt2.xyz and this website (together, the "Service"). If you accept them for an organization, you confirm that you may bind it, and "you" means that organization.</p>

      <h2>1. The Service</h2>
      <p>Context Gateway Cloud is a managed service that stores documents you provide, and answers requests from your agents and people with passages they are permitted to read. The self-hosted Context Gateway software is licensed under a separate agreement and is not covered by these terms, except where it is downloaded from this website.</p>

      <h2>2. Accounts</h2>
      <ul>
        <li>You must give accurate information when you sign up, and keep it up to date.</li>
        <li>You are responsible for everything done with your account, its organizations and the access tokens you issue, and for keeping sign-in details and tokens secret.</li>
        <li>Tell us promptly at <Fill>security or support contact</Fill> if you believe your account or a token has been compromised. You can also revoke tokens yourself in the console.</li>
        <li>You must be old enough to form a binding contract where you live, and use the Service for business or professional purposes.</li>
      </ul>

      <h2>3. Plans, fees and billing</h2>
      <ul>
        <li>Each organization has its own plan. The plans, their limits and their prices are shown on the <Link to="/pricing">pricing page</Link>.</li>
        <li>Paid plans are billed monthly in advance, in US dollars, through our payment processor. Usage charges, such as searches on plans that price them, are billed for the month in which they occur.</li>
        <li>Prices exclude taxes unless stated otherwise. <Fill>tax treatment</Fill></li>
        <li>You can change or end a paid plan from your account at any time. A change takes effect as the checkout or billing page states. <Fill>refund policy</Fill></li>
        <li>When a limit of your plan is reached, the Service refuses further requests of that kind until the limit resets or the plan changes.</li>
        <li>We may change prices with at least <Fill>notice period</Fill> notice. A change applies from your next billing period.</li>
      </ul>

      <h2>4. Your content</h2>
      <ul>
        <li>You keep all rights in the documents, data and memories you or your agents put into the Service ("Customer Content").</li>
        <li>You give us permission to host, copy, index, process and transmit Customer Content only as needed to provide, secure and support the Service for you, and as described in our <Link to="/privacy">Privacy Policy</Link>.</li>
        <li>You decide who may read Customer Content by the permissions you configure. You are responsible for setting them correctly and for having the right to upload the content.</li>
        <li>You can delete Customer Content in the console, and delete your account from your account settings.</li>
      </ul>

      <h2>5. Acceptable use</h2>
      <p>You must not, and must not let others:</p>
      <ul>
        <li>use the Service to break the law, or to store or send content you have no right to use;</li>
        <li>try to reach data of another customer, test the Service's security without our written permission, or work around its limits or access controls;</li>
        <li>overload, disrupt or reverse engineer the Service, except where the law allows it;</li>
        <li>use the Service to send malware or spam, or to harm people.</li>
      </ul>
      <p>Security research is welcome through private reports, as described on our <Link to="/security#report">security page</Link>.</p>

      <h2>6. Our rights</h2>
      <p>We own the Service, the software and the website, and their content other than Customer Content. These terms give you a right to use the Service while your account is active; they do not transfer any other rights. If you send us feedback, we may use it without any obligation to you.</p>

      <h2>7. Confidentiality</h2>
      <p>Each party will keep the other's non-public information confidential and use it only to perform under these terms, except where it must be disclosed by law.</p>

      <h2>8. Availability and changes</h2>
      <p>We work to keep the Service available and secure, but we do not promise that it will be uninterrupted or error-free unless we agree a service level in writing. We may change or improve the Service. If a change materially reduces what a paid plan includes, we will tell you in advance.</p>

      <h2>9. Suspension and termination</h2>
      <ul>
        <li>You may stop using the Service and delete your account at any time.</li>
        <li>We may suspend an organization or account that breaks these terms, does not pay, or puts the Service or other customers at risk. Where we reasonably can, we will tell you first and give you a chance to fix the problem.</li>
        <li>After termination, we delete Customer Content within <Fill>retention period after termination</Fill>, unless the law requires us to keep it.</li>
      </ul>

      <h2>10. Disclaimers</h2>
      <p>The Service helps agents retrieve and cite content, and flags or redacts some kinds of risky content. It does not guarantee that every risk is detected, and answers produced by your agents remain your responsibility. Except as stated in these terms, the Service is provided "as is", to the extent the law allows.</p>

      <h2>11. Limitation of liability</h2>
      <p>To the extent the law allows, neither party is liable for indirect or consequential losses, or for lost profits or data, and each party's total liability under these terms is limited to <Fill>liability cap, for example the fees paid in the 12 months before the claim</Fill>. Nothing in these terms limits liability that cannot be limited by law.</p>

      <h2>12. Changes to these terms</h2>
      <p>We may update these terms. We will post the new version here with a new date and, for material changes, tell account owners at least <Fill>notice period</Fill> in advance. Continuing to use the Service after that means you accept the new terms.</p>

      <h2>13. Governing law</h2>
      <p>These terms are governed by the laws of <Fill>governing law</Fill>, and the courts of <Fill>courts with jurisdiction</Fill> have exclusive jurisdiction, unless the law where you are requires otherwise.</p>

      <h2>14. Contact</h2>
      <p>Questions about these terms: <Fill>legal contact email</Fill>. Other ways to reach us are on the <Link to="/contact">contact page</Link>.</p>
    </Legal>
  );
}
