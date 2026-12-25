import React from 'react';
import Link from '@docusaurus/Link';
import Layout from '@site/src/components/site/Layout';
import { Actions, BoxLink, Button, CommandBox, Container, Eyebrow, Head, Section } from '@site/src/components/site/ui';
import Shot from '@site/src/components/site/Shot';
import Streaks from '@site/src/components/site/Streaks';
import FeatureTabs from '@site/src/components/site/FeatureTabs';
import CodeTabs from '@site/src/components/site/CodeTabs';
import WhatsNew from '@site/src/components/site/WhatsNew';
import Rows from '@site/src/components/site/Rows';
import { connectorCount } from '@site/src/components/site/Marquee';
import {
  ArrowRight, Ask, Audit, Cloud, Controls, Developer, Guardrails, Person, Server, Share, SkillScan, Skills, Spaces, Traces, Users,
} from '@site/src/components/site/icons';
import { CONSOLE } from '@site/src/components/site/links';
import { softwareLd } from '@site/src/components/site/structured';
import { useCases } from '@site/src/data/useCases';
import styles from './home.module.css';

const RUN = 'docker run -p 8080:8080 ghcr.io/context2/cxt2/gateway:latest';

const ROLES = [
  [Person, 'For teams', 'Put your documents in a space, share it with the people who need it, and search it. Every result shows the passage and where it came from.', '#teams', 'How teams use it'],
  [Controls, 'For admins', 'Decide who reads and writes each space, group people and agents, set guardrails and limits, and see every request in the audit log.', '#admins', 'What admins control'],
  [Developer, 'For developers', 'Point an MCP client, a REST call or another agent at the same spaces. Publish skills once and every permitted agent can load them.', '/developers', 'Developer overview'],
];

const TEAMS = [
  { icon: Spaces, title: 'Spaces for your documents', shot: 'space', alt: 'The Engineering space in the console, listing its documents with their source, who may read each one and when it was updated.',
    text: 'Upload files or connect a source, and the documents land in a space with its own readers and writers. Each document keeps who may read it.', link: ['Spaces and documents', '/docs/use/spaces-and-documents'] },
  { icon: Ask, title: 'Search in plain language', shot: 'playground-results', alt: 'Playground results for the question how do I roll back a deployment, with six cited passages from the Engineering space.',
    text: 'Type what you are looking for and get the passages that match, with the document and space each came from. You only ever see what you may read.', link: ['Search in the Playground', '/docs/use/search-in-the-playground'] },
  { icon: Traces, title: 'See why these results', shot: 'playground-insights', alt: 'Playground insights showing which spaces the search was routed to, how confident each decision was and that no passages were held back.',
    text: 'Insights under the results show which spaces the search went to and why, how sure each step was, and how many passages access rules held back.', link: ['Playground insights', '/docs/use/search-in-the-playground'] },
  { icon: Share, title: 'Share skills with colleagues', shot: 'skill', alt: 'The pdf-forms skill in the console, with its instructions, version, files, loads in the last seven days and who may use it.',
    text: 'A skill is a set of instructions, written once and shared. Publish it to your organization, choose who may use it, and everyone loads the same version.', link: ['Publish a skill', '/docs/use/publish-a-skill'] },
];

const ADMINS = [
  { icon: Guardrails, title: 'Guardrails on every answer', shot: 'guardrails-chain', alt: 'The content chain in the console: secret masking always on, then personal data masking, hidden text removal, blocked terms, prompt injection check and a length limit.',
    text: 'Choose the checks that run on answers and their order. Secret masking, space and document access and the boundary between organizations always run.', link: ['Organization guardrails', '/docs/cloud/organization-guardrails'] },
  { icon: Users, title: 'Groups for people and agents', shot: 'groups', alt: 'The Groups page listing groups with how many members and spaces each one has.',
    text: 'Make groups of users, registered agents and other groups, then name a group as a reader or writer of a space.', link: ['Groups', '/docs/cloud/groups'] },
  { icon: Controls, title: 'Request limits', shot: 'limits', alt: 'Request limits: requests per minute for the organization and per agent, tokens per day and per answer, and searches per day, each beside the plan value.',
    text: 'Set requests per minute for the organization and each agent, tokens a day, tokens per answer and searches a day, each at or under your plan.', link: ['Request limits', '/docs/cloud/organization-guardrails'] },
  { icon: Audit, title: 'An audit line for every request', shot: 'audit-content', alt: 'The audit log: a chart of requests over the last day, then a table of requests with time, status, who asked and the operation.',
    text: 'Every request is recorded with who asked, the operation and the decision, never the content. Filter it, export it, and open a request to see its steps.', link: ['See what was asked', '/docs/use/see-what-was-asked'] },
  { icon: Traces, title: 'Traces of each request', shot: 'traces-row', alt: 'A trace opened in the console, with a timeline of its steps: add context, check access, search, retrieve passages, order results and guardrail check.',
    text: 'Open a request to see a timeline of what happened inside it, from the access check to the guardrails, in plain product words.', link: ['Observability', '/docs/administrator/observability'] },
];

const CODE = [
  {
    label: 'MCP', file: 'mcp.json', language: 'json',
    code: `{
  "mcpServers": {
    "context-gateway": {
      "type": "http",
      "url": "https://gateway.example.com/mcp",
      "headers": { "Authorization": "Bearer <your key>" }
    }
  }
}`,
    note: 'Tools include search, ask, fetch_document, remember, recall and the skill tools. The key goes in the Authorization header.',
  },
  {
    label: 'REST', file: 'POST /cx/v1/search', language: 'bash',
    code: `curl -s https://gateway.example.com/cx/v1/search \\
  -H "Authorization: Bearer $KEY" -H 'content-type: application/json' \\
  -d '{"query": "how do I roll back a deployment?",
       "spaces": ["engineering"], "top_k": 5}'`,
    note: 'Each result carries its document and space, the passage, a score and the source, filtered to what the caller may read.',
  },
  {
    label: 'A2A', file: 'POST /a2a', language: 'bash',
    code: `curl -s https://gateway.example.com/a2a -H "Authorization: Bearer $KEY" \\
  -H 'content-type: application/json' -d '{
  "jsonrpc": "2.0", "id": 1, "method": "message/send",
  "params": {"message": {"role": "user", "messageId": "1",
    "parts": [{"kind": "text", "text": "How do we roll back?"}]}}
}'`,
    note: 'Another agent asks in plain language and gets numbered, cited passages back.',
  },
  {
    label: 'Skills', file: 'MCP tools', language: 'text',
    code: `# Connect once over MCP. The greeting lists the skills this caller may load:
#   pdf-forms: Fill PDF forms from structured data.
#   release-notes: Write release notes from merged changes.
# Before a task a skill covers, the agent loads it:
get_skill       name="pdf-forms"          # the instructions and file list
read_skill_file name="pdf-forms" path="scripts/fill.py"`,
    note: 'No install and no files on the computer. Clients that ignore the greeting can call list_skills or search_skills; a skill published later appears after the next reconnect.',
  },
];

const SKILL_FACTS = [
  ['Publish', 'Write it in the console, upload a folder or zip, or import a GitHub or GitLab folder.'],
  ['Version', 'Every publish is a numbered, immutable version. Roll back to an older one at any time.'],
  ['Scan', '33 checks read every version before an agent can load it. Blocked versions are never served.'],
  ['Share', 'Choose who may use a skill: everyone, groups, people or agents. Every load is recorded.'],
];

function HeroVisual() {
  return (
    <div className={styles.visual}>
      <Shot name="space" eager className={styles.back}
        alt="The Context Gateway console showing the Engineering space: its documents, their sources and who may read each one." />
      <Shot name="playground-results" eager className={styles.front}
        alt="Playground results with six cited passages for the question how do I roll back a deployment." />
    </div>
  );
}

export default function Home() {
  return (
    <Layout description="Context Gateway is one place for what your company knows. People search their documents and see the sources; their agents use the same spaces and permissions over MCP, REST and A2A." image="img/og/home.jpg" jsonLd={softwareLd}>
      <section className={styles.hero} aria-labelledby="hero-title">
        <Streaks />
        <div className="cx-lines cx-lines-hero" aria-hidden="true" />
        <Container className={styles.heroInner}>
          <div className={styles.heroCopy}>
            <Link to="/changelog" className={styles.news}><b>New</b><span>A redesigned console and a skills registry</span><ArrowRight size={16} /></Link>
            <h1 id="hero-title" className={styles.title}>Company knowledge, for people and their agents.</h1>
            <p className={styles.sub}>
              Upload documents, share them in spaces and search them in plain language, with the sources shown. Your agents use the
              same spaces, under the same permissions.
            </p>
            <div className={styles.boxes}>
              <CommandBox command={RUN} label="Copy the docker command" />
              <BoxLink href={CONSOLE} strong sub="Hosted by us. Basic is $0 a month.">Start free</BoxLink>
            </div>
          </div>
          <HeroVisual />
        </Container>
      </section>

      <section className={styles.roles} aria-labelledby="roles-title">
        <Container>
          <h2 id="roles-title" className={styles.statement}>
            People search it directly. <span>Their agents use it too.</span>
          </h2>
          <p className={styles.statementSub}>One set of spaces, one set of permissions, one audit log, whether the question comes from a colleague in the console or an assistant over MCP.</p>
          <div className={styles.rolesRows}><Rows items={ROLES.map(([, title, text, to, more]) => ({ title, text, to, more }))} /></div>
        </Container>
      </section>

      <Section id="teams" labelledBy="teams-title">
        <Head id="teams-title" eyebrow="For teams" title="Search your own documents, and see where every passage came from."
          lead="Everyone in your organization signs in to the console, opens the spaces they may read and searches. Nothing you may not read ever shapes a result." />
        <FeatureTabs items={TEAMS} label="What teams do in Context Gateway" />
      </Section>

      <Section id="agents" labelledBy="agents-title">
        <div className={styles.agents}>
          <div className={styles.agentsCopy}>
            <Head id="agents-title" eyebrow="For agents" title="Your agents use the same spaces, with the same rules."
              lead="An agent gets a key, then searches over MCP, REST or A2A. It sees only what its key allows, and when it acts for a person, only what both may read." />
            <ul className={styles.points}>
              <li><b>Connect in three steps.</b> Create a key, choose a client, copy a ready setup and try a prompt.</li>
              <li><b>Keys in a header.</b> Every client sends its key in an Authorization header. A client that cannot send a header, such as the Claude.ai and Claude Desktop custom connectors, cannot connect.</li>
              <li><b>Memory per agent and person.</b> What an agent remembers for one person stays with that person.</li>
            </ul>
            <Actions><Button to="/developers">Developer overview</Button><Button to="/docs/get-started/connect-an-agent" variant="secondary">Connect an agent</Button></Actions>
          </div>
          <div className={styles.agentsCode}>
            <CodeTabs tabs={CODE} />
          </div>
        </div>
      </Section>

      <Section id="skills" labelledBy="skills-title" className={styles.skillsBand}>
        <Streaks variant="section" />
        <div className={styles.skills}>
          <Head id="skills-title" eyebrow="Skills registry" title="Write instructions once. Every permitted agent loads the same version."
            lead="Skills are folders with a SKILL.md: how to fill a form, write release notes or answer a refund. Publish them to your organization and agents load them over the MCP connection they already use." />
          <div className={styles.skillsVisual}>
            <Shot name="skill-files" className={styles.skillsBack} alt="The Files tab of the pdf-forms skill: a file tree with SKILL.md, a script and a reference file, and a preview of the instructions." />
            <Shot name="skill-security" className={styles.skillsFront} alt="The Security tab of a skill: a Warning result with three findings, each linked to its file and line, and Accept finding buttons." />
          </div>
          <dl className={styles.facts}>
            {SKILL_FACTS.map(([t, d], i) => (
              <div key={t} className="cx-reveal" style={{ '--i': i }}><dt>{t}</dt><dd>{d}</dd></div>
            ))}
          </dl>
          <p className={styles.note}><Skills size={16} /> Skills are on the Standard and Ultimate plans. <Link to="/products#skills">How the registry works</Link></p>
        </div>
      </Section>

      <Section id="admins" labelledBy="admins-title">
        <Head id="admins-title" eyebrow="For admins" title="Control who reads what, and see everything that was asked."
          lead="Access is decided before anything is searched, the same way for a person in the console and an agent over MCP." />
        <FeatureTabs items={ADMINS} reverse label="What admins control in Context Gateway" />
        <p className={styles.after}><SkillScan size={16} /> The gateway only serves text. It never runs a skill or a script. <Link to="/security">How security works</Link></p>
      </Section>

      <Section labelledBy="new">
        <WhatsNew />
      </Section>

      <Section id="run" labelledBy="run-title">
        <Head id="run-title" eyebrow="Run it" title="Hosted by us, or on your own servers." />
        <div className={styles.run}>
          <div className={styles.runCell}>
            <span className={styles.runBadge}><Cloud size={16} /> Hosted</span>
            <h3>Sign up, create an organization, add documents.</h3>
            <p>We run and update the gateway. Each organization has its own plan, members and limits, and up to three organizations sit under one account. Basic is $0; Standard is $49 and Ultimate $399 a month per organization.</p>
            <Actions><Button href={CONSOLE}>Start free</Button><Button to="/pricing" variant="ghost">Compare plans</Button></Actions>
          </div>
          <div className={styles.runCell}>
            <span className={styles.runBadge}><Server size={16} /> Self-hosted</span>
            <h3>One container next to your PostgreSQL.</h3>
            <p>Run the same gateway with your single sign-on, every connector in the marketplace and your own settings. There are no plans: the limits are the ones you set.</p>
            <CommandBox command={RUN} label="Copy the docker command" className={styles.runCommand} />
            <Actions><Button to="/docs/installation/overview" variant="secondary">Install guide</Button><Button to="/products#compare" variant="ghost">Compare hosted and self-hosted</Button></Actions>
          </div>
        </div>
        <p className={styles.after}>Sources include uploads and {connectorCount} connectors such as Confluence, SharePoint, Google Drive and Zendesk. <Link to="/marketplace">See the marketplace</Link></p>
      </Section>

      <Section labelledBy="cases-title">
        <Eyebrow>Use cases</Eyebrow>
        <h2 id="cases-title" className="sr-only">Use cases</h2>
        <ul className={styles.cases}>
          {useCases.map((u) => (
            <li key={u.slug}><Link to={`/use-cases/${u.slug}`}><span>{u.name}</span><small>{u.tagline}</small></Link></li>
          ))}
        </ul>
      </Section>

      <section className={styles.closing} aria-labelledby="closing">
        <Streaks variant="closing" />
        <Container className={styles.closingInner}>
          <div className={styles.closingCopy}>
            <h2 id="closing">Bring what your company knows into one place.</h2>
            <p>Start on Basic at no cost and invite your team, or read the quickstart and run it yourself.</p>
          </div>
          <div className={styles.closingBoxes}>
            <BoxLink href={CONSOLE} strong sub="Hosted. Basic is $0 a month.">Start free</BoxLink>
            <BoxLink to="/docs/" sub="Guides for people, admins and developers">Read the docs</BoxLink>
            <BoxLink to="/contact" sub="Plans, self-hosting and licensing">Talk to us</BoxLink>
          </div>
        </Container>
      </section>
    </Layout>
  );
}
