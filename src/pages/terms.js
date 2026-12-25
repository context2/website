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

export default function Terms() {
  return (
    <Legal title="Terms of Service" updated="December 25, 2026"
      description="The terms that apply when you use Context Gateway Cloud and the CXT2 website.">
      <aside style={summary} aria-label="Summary">
        <p><strong>In short.</strong> These terms are the agreement between you and CXT2 for Context Gateway Cloud. The main points:</p>
        <ul>
          <li>The Service is for businesses and professionals, and you must be 18 or older.</li>
          <li>Paid plans are billed monthly in advance, in US dollars. You can change or end a plan from your account at any time.</li>
          <li>Your content stays yours. We use it only to run, secure and support the Service for you.</li>
          <li>You decide who can read what, and you are responsible for what your agents do with the answers.</li>
          <li>If your account ends, you have 30 days to export your content before it is deleted.</li>
        </ul>
        <p>This summary helps you read the terms. It does not replace them.</p>
      </aside>

      <p>These terms are an agreement between you and CXT2 ("CXT2", "we", "us"). CXT2 provides Context Gateway Cloud. These terms apply when you create an account for, or use, Context Gateway Cloud, the console at console.cxt2.xyz, the account pages at control.cxt2.xyz and this website (together, the "Service"). If you accept these terms for an organization, you confirm that you have the authority to bind it, and "you" then means that organization.</p>
      <p>Our <Link to="/privacy">Privacy Policy</Link> explains how we handle personal information. Please read it with these terms.</p>

      <h2>1. The Service and who it is for</h2>
      <p>Context Gateway Cloud is a managed service. It stores the documents, memories and skills you provide, and answers requests from your people and agents with the passages they are permitted to read. You use it from the console, and your agents connect to it over MCP, REST and A2A.</p>
      <ul>
        <li>The Service is for businesses and professionals. It is not offered to consumers for personal use.</li>
        <li>You must be at least 18 years old, and old enough to form a binding contract where you live.</li>
        <li>The self-hosted Context Gateway software is licensed under a separate agreement and is not covered by these terms. These terms still apply to your use of this website.</li>
      </ul>

      <h2>2. Accounts and security of tokens</h2>
      <ul>
        <li>You must give accurate information when you sign up, and keep it up to date.</li>
        <li>An account can hold a limited number of organizations, as described in <Link to="/docs/cloud/organizations-and-plans">Organizations and plans</Link>. The account owner manages billing for each organization they own.</li>
        <li>You are responsible for everything done with your account, its organizations and the access tokens you issue. Keep sign-in details and tokens secret, and give each person and agent only the access they need.</li>
        <li>If you believe your account or a token has been compromised, revoke the token in the console at once and email <a href="mailto:support@cxt2.xyz">support@cxt2.xyz</a>. See <Link to="/docs/administrator/tokens">Tokens</Link> for how tokens work.</li>
        <li>People you invite to an organization use their own accounts and must also accept these terms.</li>
      </ul>

      <h2>3. Plans, fees and billing</h2>
      <ul>
        <li>Each organization has its own plan: Basic, Standard or Ultimate. The current prices, limits and features of each plan are on the <Link to="/pricing">pricing page</Link>. Basic has no fee. For questions about plans, email <a href="mailto:sales@cxt2.xyz">sales@cxt2.xyz</a>.</li>
        <li>Paid plans are billed monthly in advance, in US dollars, through our payment processor. Usage charges, such as searches on plans that price them, are billed for the month in which they occur.</li>
        <li>Prices do not include taxes. Where the law requires it, we add the applicable taxes to your invoice.</li>
        <li>You can change or end a paid plan from your account at control.cxt2.xyz at any time. An upgrade starts at once, and the difference for the rest of the current period is charged then. A downgrade, or a move back to Basic, takes effect at the end of the period you have paid for. See <Link to="/docs/cloud/billing">Billing and your account</Link>.</li>
        <li>If a payment fails, we will tell you and ask you to update your card. If it is still not paid, we may move the organization to Basic or suspend paid features.</li>
        <li>Each plan has limits, such as spaces, documents and searches a day. When a limit is reached, the Service refuses further requests of that kind, with a message that names the limit, until the limit resets or the plan changes. Reaching a limit does not add anything to your bill. You can see what an organization has used in <Link to="/docs/cloud/plan-and-usage">Plan and usage</Link>.</li>
        <li>We may change prices with at least 30 days notice. A change applies from your next billing period after the notice ends.</li>
        <li>Fees already paid are not refunded, except where the law requires a refund or the checkout says otherwise.</li>
      </ul>

      <h2>4. Your content</h2>
      <ul>
        <li>You keep all rights in the documents, data, memories and skills that you or your agents put into the Service, and in the queries and answers they exchange ("Customer Content").</li>
        <li>You give us a limited permission to host, copy, index, process and transmit Customer Content only as needed to run, secure and support the Service for you, and as described in our <Link to="/privacy">Privacy Policy</Link>. We do not sell Customer Content or use it to train models for anyone else.</li>
        <li>You are responsible for having the right to upload Customer Content and to let us process it for you.</li>
        <li>You decide who may read and write Customer Content through the groups and grants you configure. You are responsible for setting them correctly. See <Link to="/docs/cloud/groups">Groups</Link>.</li>
        <li>You can delete documents, spaces and organizations in the console, and delete your account from your account settings. Deletion that you start yourself takes effect at once and cannot be undone.</li>
      </ul>

      <h2>5. Acceptable use</h2>
      <p>You must not, and must not let others:</p>
      <ul>
        <li>use the Service to break the law, or to store or send content that is unlawful or that you have no right to use;</li>
        <li>try to reach the data of another organization, or to get around the boundary between organizations, the permissions or other access controls;</li>
        <li>test the security of the Service without our written permission;</li>
        <li>abuse or work around plan limits, for example by spreading one workload over several accounts or organizations to avoid them;</li>
        <li>publish skills that contain malware, hidden instructions or code meant to harm people or systems;</li>
        <li>overload, disrupt or reverse engineer the Service, except where the law allows it;</li>
        <li>use the Service to send spam, or to harm or harass people;</li>
        <li>resell, rent or offer the Service to third parties as your own service, unless we agree to it in writing.</li>
      </ul>
      <p>Security research is welcome through private reports, as described on our <Link to="/security#report">security page</Link>.</p>

      <h2>6. Skills and agents you connect</h2>
      <ul>
        <li>You choose which agents connect to the Service, which tokens they use and which spaces they may read.</li>
        <li>The Service returns passages and skills as text. It never runs a skill, a script or a command. Your agents decide what to do with what they receive.</li>
        <li>Skills are scanned before they are served, and some risky content in answers is flagged or masked. These checks reduce risk, but they do not catch everything.</li>
        <li>You are responsible for what your agents do with the answers and skills they receive, and for the skills your organization publishes.</li>
      </ul>

      <h2>7. Third-party tools and sources</h2>
      <p>You may connect the Service to tools and sources run by others, such as document stores, help desks, agent platforms and AI gateways. Your use of those tools is governed by your agreements with their providers. We are not responsible for them, for their availability, or for what they do with data you send them. When you connect a source, you confirm that you may let the Service read its content for you.</p>

      <h2>8. Our service levels</h2>
      <p>We work to keep the Service available, fast and secure. The Service is provided as available, and we do not promise that it will be uninterrupted or error-free. We sometimes need to carry out maintenance, and we try to do it at quiet times and keep interruptions short. We may change or improve the Service. If a change materially reduces what a paid plan includes, we will tell you in advance.</p>

      <h2>9. Intellectual property of CXT2</h2>
      <p>CXT2 owns the Service, its software, the console, this website and their content, other than Customer Content. The CXT2 and Context Gateway names and logos are ours. These terms give you a right to use the Service while your account is active. They do not transfer any other rights, and they do not let you use our names or logos without our permission.</p>

      <h2>10. Feedback</h2>
      <p>If you send us ideas, suggestions or other feedback about the Service, we may use them freely, without any obligation to you.</p>

      <h2>11. Confidentiality</h2>
      <p>Each of us may learn non-public information about the other, such as Customer Content, plans or security details. Each of us will keep the other's non-public information confidential, use it only to perform under these terms, and protect it with reasonable care. This does not apply to information that is public through no fault of the receiver, that the receiver already had or developed on its own, or that must be disclosed by law.</p>

      <h2>12. Suspension and termination</h2>
      <ul>
        <li>You may stop using the Service at any time. You can end paid plans from your account, delete organizations in the console, and delete your account from your account settings.</li>
        <li>We may suspend or end an organization or account that breaks these terms, does not pay, or puts the Service, other customers or other people at risk. Where it is reasonable, we will tell you first and give you a chance to fix the problem. A suspended organization keeps its data.</li>
        <li>If we end your account, or your account ends for any reason other than your own deletion, you have 30 days to sign in and export your Customer Content. After that we delete it. Copies in our backups are removed as those backups roll off in the normal course, unless the law requires us to keep them.</li>
        <li>Sections that by their nature should survive the end of these terms, such as fees owed, confidentiality, disclaimers, limitation of liability and indemnity, continue to apply.</li>
      </ul>

      <h2>13. Disclaimers</h2>
      <p>To the extent the law allows, the Service is provided "as is", without warranties of any kind beyond those stated in these terms.</p>
      <ul>
        <li>Answers come from your own documents. They are not legal, medical, financial or other professional advice.</li>
        <li>Retrieval can be incomplete or out of date. An answer may miss a relevant passage, or include one that is less relevant.</li>
        <li>Guardrails and skill scanning flag or mask what they recognise. They do not guarantee that every risk is detected.</li>
      </ul>

      <h2>14. Limitation of liability</h2>
      <p>To the extent the law permits, neither you nor we are liable for indirect or consequential loss, or for lost profits, revenue or data, arising from these terms or the Service. To the extent the law permits, each party's total liability under these terms is limited to the fees you paid for the Service in the twelve months before the event that gave rise to the claim. Nothing in these terms limits liability that cannot be limited by law.</p>

      <h2>15. Indemnity</h2>
      <p>You will defend and compensate us against claims by third parties, and the related losses and reasonable costs, that arise from your Customer Content or from your unlawful use of the Service.</p>

      <h2>16. Changes to these terms</h2>
      <p>We may update these terms. We will post the new version here with a new date. For material changes, we will tell account owners at least 30 days in advance, on the account pages or by email. If you keep using the Service after a change takes effect, you accept the new terms. If you do not agree, you can end your plan and stop using the Service before then.</p>

      <h2>17. General</h2>
      <ul>
        <li><strong>Entire agreement.</strong> These terms, with the Privacy Policy and anything shown at checkout, are the whole agreement between you and us about the Service.</li>
        <li><strong>Severability.</strong> If a part of these terms cannot be enforced, the rest still applies.</li>
        <li><strong>No waiver.</strong> If we do not enforce a right at once, we do not give it up.</li>
        <li><strong>Assignment.</strong> You may not transfer these terms to someone else without our consent. We may transfer them as part of a merger, acquisition or sale of the Service, and we will tell you if we do.</li>
        <li><strong>Notices.</strong> We send notices through the account pages or to the email address on your account. You can send notices to us at <a href="mailto:legal@cxt2.xyz">legal@cxt2.xyz</a>.</li>
        <li><strong>Governing law.</strong> These terms are governed by the law that applies to the contract between you and us, and nothing here removes rights you have under mandatory law.</li>
      </ul>

      <h2>18. Contact</h2>
      <ul>
        <li>Questions about these terms, and legal notices: <a href="mailto:legal@cxt2.xyz">legal@cxt2.xyz</a>.</li>
        <li>Your account, a security incident or a compromised token: <a href="mailto:support@cxt2.xyz">support@cxt2.xyz</a>.</li>
        <li>Plans and self-hosted licensing: <a href="mailto:sales@cxt2.xyz">sales@cxt2.xyz</a>.</li>
        <li>A vulnerability in the software: report it privately, as described on our <Link to="/security#report">security page</Link>, and never in public.</li>
      </ul>
      <p>All the ways to reach us are on the <Link to="/contact">contact page</Link>.</p>
    </Legal>
  );
}
