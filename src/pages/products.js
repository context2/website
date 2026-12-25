import React from 'react';
import Link from '@docusaurus/Link';
import CodeBlock from '@theme/CodeBlock';
import Layout from '@site/src/components/site/Layout';
import Feature from '@site/src/components/site/Feature';
import List from '@site/src/components/site/List';
import { Actions, BoxLink, Button, Check, Head, PageHero, Section } from '@site/src/components/site/ui';
import { Cloud, Server } from '@site/src/components/site/icons';
import { CONSOLE, CONTROL } from '@site/src/components/site/links';
import { softwareLd } from '@site/src/components/site/structured';
import styles from './inner.module.css';
import page from './products.module.css';

// The console's sidebar, group by group, with what each page is for
const CONSOLE_PAGES = [
  ['Resources', [['Spaces', 'Documents, sources, versions and who may read them.'], ['Skills', 'Instructions your agents can load.'], ['Graph', 'How your documents connect.']]],
  ['Connections', [['Agents', 'Your agents and what they remember.'], ['Connect', 'Make a key, then connect an assistant or agent.']]],
  ['Access control', [['Access', 'See who can read a document or skill.'], ['Groups', 'Users, agents and groups, shared as one.'], ['Organizations', 'Members, agents, settings and invitations.']]],
  ['Configure', [['Guardrails', 'Checks every request passes, in order.'], ['Skill security', 'Checks every skill before agents load it.'], ['Request limits', 'How much your agents may ask for.']]],
  ['Monitor', [['Audit log', 'Every request, without its content.'], ['Traces', 'What happened inside each request.']]],
  ['Test', [['Playground', 'Try a search as you or an agent.']]],
];

const ROWS = [
  ['Who runs the gateway', 'CXT2', 'You'],
  ['Where content is stored', 'The hosted service', 'Your PostgreSQL database'],
  ['How people sign in', 'A CXT2 account', 'Your OpenID Connect provider'],
  ['Organizations', 'Up to 3 per account, each with its own plan', 'As many as you configure'],
  ['Sources', 'File uploads on every plan; every connector on Ultimate', 'Every connector'],
  ['Skills registry', 'On Standard and Ultimate, within the plan', 'Included, with no plan limits'],
  ['Playground insights', 'On every plan', 'Included'],
  ['Guardrails', 'Request limits and a content chain per organization; secret masking always on', 'One gateway-wide chain you configure'],
  ['Plugins, models and runtime', 'Chosen and run by us', 'Installed and configured by you'],
  ['Limits', 'Set by your plan, lowered by your admins', 'Set by you'],
  ['Updates', 'Applied by us', 'Applied by you, from the changelog'],
  ['MCP, REST and A2A', 'Yes', 'Yes'],
  ['Price', 'From $0 a month per organization', 'Contact us'],
];

const RUN = `docker run -d --name contextgw -p 8080:8080 \\
  -e DB_DSN='postgresql://contextgw:***@db.example.com:5432/contextgw' \\
  -v data:/data \\
  ghcr.io/context2/cxt2/gateway:latest`;

export default function Products() {
  return (
    <Layout title="Product" description="Context Gateway: spaces for your documents, answers with sources, a skills registry, access control, guardrails and an audit log, for people and their agents. Hosted or self-hosted." image="img/og/products.jpg" jsonLd={softwareLd}>
      <PageHero eyebrow="Product" title="One place for knowledge, shared by people and agents."
        lead="Context Gateway keeps your documents in spaces, answers questions with their sources, serves shared skills, and decides on every request who may read what. People use it in the console; agents use it over MCP, REST and A2A."
        visual="overview" visualAlt="The console Overview with one search box and Quick Links."
        overlay="playground-insights" overlayAlt="Playground insights: the spaces a search went to and why, and how confident each decision was."
        boxes={<><BoxLink href={CONSOLE} strong sub="Hosted. Basic is $0 a month.">Start free</BoxLink><BoxLink to="/pricing" sub="Basic, Standard and Ultimate">See plans</BoxLink></>} />

      <Feature id="spaces" eyebrow="Spaces and documents" title="Spaces keep your documents, and who may read them."
        shot="space" alt="The Engineering space: its documents with their source, who may read each one, how many passages it has and when it was updated."
        lead="A space is a collection of documents with its own readers and writers. Upload files, or connect a source and keep it in sync.">
        <List items={[
          ['Upload or connect.', 'Uploads work on every plan. Connectors such as Confluence, SharePoint, Google Drive and Zendesk are on Ultimate, and on every self-hosted gateway.'],
          ['Readers and writers.', 'Give a space to everyone, to groups, to people or to agents. A document can also carry its own readers from the source.'],
          ['Versions and sync.', 'A space keeps numbered versions, and connected sources sync on a schedule or when you ask.'],
          ['Graph.', 'See how documents, sections and the things they mention connect.'],
        ]} />
        <Actions><Button to="/docs/use/spaces-and-documents" variant="ghost">Spaces and documents</Button></Actions>
      </Feature>

      <Feature id="search" reverse eyebrow="Search with sources" title="Search in plain language. See where every passage came from."
        shot="playground-results" alt="Playground results for how do I roll back a deployment: six passages, each with its document, space and score."
        overlay="playground-insights" overlayAlt="Playground insights: the spaces searched and why, how confident each decision was, and no passages held back by access rules."
        lead="The Playground returns the passages that matter, each with its document and space. You only see what you may read, and it never writes answers of its own.">
        <List items={[
          ['Run as you, or as an agent.', 'Search as yourself, as an agent with no user, or as an agent acting for a specific person.'],
          ['Insights.', 'See which spaces the search went to and why, how confident each decision was, and how many passages access rules held back. On every plan, with no daily cap.'],
          ['The same search your agents get.', 'What you see in the Playground is what an agent with the same access receives over MCP or REST.'],
        ]} />
        <Actions><Button to="/docs/use/search-in-the-playground" variant="ghost">Search in the Playground</Button></Actions>
      </Feature>

      <Feature id="skills" eyebrow="Skills registry" title="Publish skills once, and let every permitted agent load them."
        shot="skill-files" alt="The Files tab of the pdf-forms skill: a tree with SKILL.md, a helper script and a reference file, and a preview of the instructions."
        overlay="skill-security" overlayAlt="The Security tab of a skill: a Warning result and three findings, each linked to its file and line."
        lead="A skill is a folder with a SKILL.md: instructions, and the files they refer to. Your organization publishes it once; agents load it over the MCP connection they already use.">
        <List items={[
          ['Publish your way.', 'Write it in the console, upload a folder or zip, or import a GitHub or GitLab folder, up to 50 skills at a time. Publishing the same content again adds nothing.'],
          ['Versions and rollback.', 'Every publish is an immutable, numbered version. Latest is the newest one served; a rollback pins an older one until the next publish.'],
          ['Checked before it is served.', '33 checks read every version first: secrets, hidden text, orders to agents, risky commands, encoded payloads, look-alike names and more. No outside service is used, and a blocked version is never served.'],
          ['Your policy.', 'Set when a skill is blocked or warned, trust your own sites, switch off checks that do not apply, and accept findings with a recorded reason.'],
          ['Shared on purpose.', 'Reading a skill needs a grant: everyone, groups, people or agents. Another organization never sees it, and every load is recorded.'],
          ['For agents.', 'Served only over MCP: agents find the skills they may load through the connection they already use, with list_skills, search_skills, get_skill and read_skill_file, skill:// resources and the use_skill prompt. Nothing to install and no files on the computer.'],
        ]} />
        <p className={styles.small}>Hosted, skills are on Standard (50 skills, 200 MB) and Ultimate (500 skills, 2 GB). Ultimate adds a security review of each new version, suggested skills for a task, a health check and a description helper.</p>
        <Actions><Button to="/docs/use/publish-a-skill" variant="ghost">Publish a skill</Button></Actions>
      </Feature>

      <Feature id="access" reverse eyebrow="Access and guardrails" title="Access is decided before anything is searched."
        shot="guardrails-chain" alt="The content chain: secret masking always on, then personal data masking, hidden text removal, blocked terms, prompt injection check and a length limit, each on."
        overlay="groups" overlayAlt="The Groups page with each group's members and spaces."
        lead="The same rules apply to a person in the console and an agent over MCP. A document you may not read never changes a result, an order or a count.">
        <List items={[
          ['Groups.', 'Groups of users, registered agents and other groups, up to five levels deep, 200 direct members each and 50 per organization.'],
          ['Always on.', 'Space access, document access, the boundary between organizations and secret masking run on every request and cannot be turned off.'],
          ['Content chain.', 'Choose and order the checks on answers: personal data masking, IP address masking, hidden text and markup removal, link safety with trusted sites, a prompt injection check, blocked terms and a length limit.'],
          ['Request limits.', 'Requests per minute for the organization and per agent, tokens a day per agent, tokens per answer and searches a day, each at or under your plan.'],
          ['Access check.', 'Pick a document or a skill and a caller, and see whether they may read it.'],
        ]} />
        <Actions><Button to="/security" variant="ghost">How security works</Button></Actions>
      </Feature>

      <Feature id="audit" eyebrow="Audit log and traces" title="See what was asked, by whom, and what happened."
        shot="audit" alt="The audit log: requests over the last day as a chart, and a table of requests with time, status, who asked and the operation."
        overlay="traces-row" overlayAlt="A trace with a timeline of its steps: add context, check access, search, retrieve passages, order results and guardrail check."
        lead="Every request is recorded with who asked, the operation and the decision, never the content. Admins and developers can open a request and follow its steps.">
        <List items={[
          ['Audit log.', 'Succeeded, denied and failed requests over time, with filters for status, who, operation, space and document, and an export.'],
          ['Traces.', 'A timeline of each request, from the access check to the guardrails. An organization sees only its own.'],
          ['Agents.', 'Each agent with its permissions, requests today, what it remembers and for how many people.'],
        ]} />
        <Actions><Button to="/docs/use/see-what-was-asked" variant="ghost">See what was asked</Button></Actions>
      </Feature>

      <Feature id="connect" reverse eyebrow="Connect agents" title="Connect an agent in three steps."
        shot="connect" alt="The Connect page, step one of three: name the agent and choose its access, from read only to everything short of admin."
        lead="Create a key, choose a client, then copy a ready setup with the key filled in, check the connection and try a prompt.">
        <List items={[
          ['Any client.', 'An MCP client, an editor, a desktop assistant, a REST call or another agent over A2A.'],
          ['Keys in a header.', 'Every client sends its key in an Authorization: Bearer header. Clients that cannot send a header, such as the Claude.ai and Claude Desktop custom connectors, cannot connect.'],
          ['Acting for a person.', 'Pick the person an agent works for; it then sees only what both of them may read.'],
        ]} />
        <Actions><Button to="/developers" variant="ghost">Developer overview</Button></Actions>
      </Feature>

      <Section id="console" labelledBy="console-title">
        <Head id="console-title" eyebrow="The console" title="Every page, where you expect it."
          lead="A top bar with search and your organizations, and a sidebar in plain groups. The Overview is one search box with quick actions, and Quick Links to the common tasks." />
        <div className={page.console}>
          {CONSOLE_PAGES.map(([group, pages]) => (
            <div key={group} className={page.group}>
              <h3>{group}</h3>
              <ul>{pages.map(([name, text]) => <li key={name}><b>{name}</b><span>{text}</span></li>)}</ul>
            </div>
          ))}
        </div>
        <p className={styles.small}>People who run their own gateway also see Users, Plugins, Models, Runtime and Intelligence. Pages refresh by themselves when their data changes.</p>
      </Section>

      <Section id="hosted" labelledBy="hosted-title">
        <div className={styles.split}>
          <div>
            <span className={styles.badge}><Cloud size={16} /> Hosted</span>
            <Head id="hosted-title" title="Context Gateway, hosted by us."
              lead="Nothing to install: sign up, create an organization, add documents and invite your team. Each organization has its own plan, members and limits." />
            <Actions><Button href={CONSOLE}>Start free</Button><Button to="/pricing" variant="secondary">See plans</Button></Actions>
            <p className={styles.small}>The console is at <a href={CONSOLE}>console.cxt2.xyz</a>; your account and billing are at <a href={CONTROL}>control.cxt2.xyz</a>.</p>
          </div>
          <ul className={styles.checks}>
            {[
              ['Up to 3 organizations per account, each with its own plan', '/docs/cloud/organizations-and-plans'],
              ['Invite members by email; only the account owner pays', '/docs/cloud/organizations-and-plans'],
              ['Groups of users, agents and sub-groups for space access', '/docs/cloud/groups'],
              ['Request limits and a content chain for each organization', '/docs/cloud/organization-guardrails'],
              ['Plan and usage shown as plain figures', '/docs/cloud/plan-and-usage'],
              ['Console pages that update by themselves', '/docs/cloud/live-updates'],
            ].map(([c, to]) => <Check key={c}><Link to={to}>{c}</Link></Check>)}
            <Check>We run, update and scale the gateway</Check>
          </ul>
        </div>
      </Section>

      <Section id="self-hosted" labelledBy="self-title">
        <div className={styles.split}>
          <div>
            <span className={styles.badge}><Server size={16} /> Self-hosted</span>
            <Head id="self-title" title="The same gateway, on your own servers."
              lead="Run it next to your data, behind your own single sign-on, with every setting in your hands. The same API and the same documentation." />
            <Actions><Button to="/docs/installation/overview">Install guide</Button><Button to="/contact" variant="secondary">Talk to us about licensing</Button></Actions>
          </div>
          <ul className={styles.checks}>
            {[
              'One container image, with Docker, Docker Compose or Kubernetes',
              'PostgreSQL as the store',
              'Single sign-on with your OpenID Connect provider',
              'Every connector, parser and guardrail in the marketplace',
              'Optional Open Policy Agent, NATS events and OpenTelemetry traces',
              'Configured in a settings file or in the console',
            ].map((c) => <Check key={c}>{c}</Check>)}
          </ul>
        </div>
        <div className={styles.code}>
          <CodeBlock language="bash" title="Run the gateway">{RUN}</CodeBlock>
          <p className={styles.small}>Then open <code>http://localhost:8080/console</code>. The <Link to="/docs/get-started/quickstart">quickstart</Link> has the full steps.</p>
        </div>
      </Section>

      <Section id="compare" labelledBy="compare-title">
        <Head id="compare-title" eyebrow="Compare" title="Hosted or self-hosted?"
          lead="Both run the same gateway. The difference is who operates it and where your content lives." />
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <caption className="sr-only">Hosted compared with self-hosted</caption>
            <thead><tr><th scope="col"><span className="sr-only">Feature</span></th><th scope="col">Hosted</th><th scope="col">Self-hosted</th></tr></thead>
            <tbody>
              {ROWS.map(([label, cloud, self]) => <tr key={label}><th scope="row">{label}</th><td>{cloud}</td><td>{self}</td></tr>)}
            </tbody>
          </table>
        </div>
      </Section>
    </Layout>
  );
}
