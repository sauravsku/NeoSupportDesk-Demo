import React, { useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';

const businessPhone = '9662111619';
const brandName = 'Neo Service Desk';
const businessMessage = 'Hi, I would like to discuss Neo Service Desk for service management, task management, and support services.';
const demoMessage = 'Hi, I would like to request a Neo Service Desk demo. Please share available slots and commercial details.';
const whatsappUrl = (message) => `https://wa.me/91${businessPhone}?text=${encodeURIComponent(message)}`;

const stats = [
  ['1 day', 'Critical TAT'],
  ['L0-L4', 'Support tiers'],
  ['99.9%', 'Cloud target'],
  ['100%', 'Audit trail']
];

const coreFeatures = [
  ['Service request management', 'Capture incidents, requests, changes, queries, approvals, and operational issues in one structured queue.'],
  ['Task management', 'Create tasks from tickets, assign owners, track due dates, map dependencies, and monitor internal workstreams.'],
  ['Support services desk', 'Run internal IT, operations, HR, facilities, vendor, application, and customer-support workflows from one console.'],
  ['Remote branch support', 'Support distributed offices, field teams, remote branches, franchise units, and regional operations with clear ownership.'],
  ['SLA & TAT engine', 'Configure priority rules, response targets, reminders, escalation windows, and breach visibility for every service category.'],
  ['Assignment automation', 'Route tickets by category, priority, location, department, workload, escalation level, or custom business rule.'],
  ['Lifecycle workflow', 'Create, validate, assign, work, escalate, resolve, accept/reject, close, reopen, and retain full history.'],
  ['L1-L4 escalation', 'Move work from first response to specialist teams and controlled external vendors without losing context.'],
  ['Document evidence', 'Upload screenshots, PDFs, logs, approvals, closure proof, and policy documents with ticket-level retention.'],
  ['Follow-up management', 'Schedule callbacks, reminders, pending-user nudges, repeated follow-ups, and management escalations.'],
  ['Knowledge base', 'Publish FAQs, SOPs, troubleshooting notes, resolution templates, and self-service articles.'],
  ['Reports & insights', 'Track SLA compliance, MTTR, queue health, aging, workloads, category trends, CSAT, and breach reasons.'],
  ['Security & access control', 'Role-based access, vendor scoping, sensitive-field controls, time-bound accounts, and complete audit logs.'],
  ['Customization layer', 'Fields, forms, workflows, dashboards, roles, branding, integrations, and reports can be customized on request.']
];

const featureInsights = [
  ['Lower response leakage', 'Every request has an owner, timeline, priority, and next action—reducing invisible work and follow-up chaos.'],
  ['Cleaner management reviews', 'Leadership can review SLA health, unresolved queues, aging, department load, and recurring categories without manual spreadsheets.'],
  ['Better distributed support', 'Remote branches and field teams get the same structured service experience as head office teams.'],
  ['Faster technical handoff', 'Task management, GitLab integration, document uploads, and audit notes keep support and delivery teams aligned.']
];

const premiumFeatures = [
  ['Live chat', 'Real-time support chat with transcript capture, routing, and chat-to-ticket conversion.'],
  ['Co-browsing', 'Permission-led assisted browsing for faster support during complex user journeys.'],
  ['Document upload vault', 'Secure evidence uploads for screenshots, PDFs, logs, approvals, and closure proof.'],
  ['Advanced task board', 'Kanban-style ownership, due dates, dependencies, internal notes, and completion tracking.'],
  ['GitLab integration', 'Link tickets to GitLab issues, commits, merge requests, release notes, and technical resolution status.'],
  ['Smart follow-ups', 'Automated reminders, callbacks, escalation nudges, repeated follow-up chains, and pending-user alerts.']
];

const plans = [
  {
    name: 'Cloud Managed',
    tag: 'Fastest rollout',
    price: '₹4,199',
    unit: 'per standard license / month',
    officePrice: '₹4,499 per head-office license / month',
    setup: '₹1,75,000 one-time onboarding',
    license: 'Minimum 25 licenses',
    description: 'Managed cloud deployment for teams that want quick launch, predictable upgrades, backups, and secure access.',
    includes: ['Cloud hosting included', 'Managed upgrades and patches', 'Daily backup retention', 'SLA dashboard and reports', 'Remote branch support workflows', 'Email and WhatsApp-ready alerts']
  },
  {
    name: 'On-Prem Enterprise',
    tag: 'Maximum control',
    price: '₹39,999',
    unit: 'per standard license / year',
    officePrice: '₹44,999 per head-office license / year',
    setup: '₹9,50,000 deployment & configuration',
    license: 'Minimum 50 licenses',
    description: 'Private deployment for organizations that need local infrastructure, custom security controls, and deeper governance.',
    includes: ['Runs in your environment', 'Custom backup and retention policy', 'AD/LDAP/SSO integration option', 'Database and infra hardening support', 'Vendor access governance', 'Custom reports and workflows']
  }
];

const premiumPricing = [
  ['Live chat', '₹999', 'per license / month', 'Chat console, routing, transcript, and chat-to-ticket conversion.'],
  ['Co-browsing', '₹1,499', 'per license / month', 'Permission-based guided support sessions for remote users.'],
  ['GitLab integration', '₹1,999', 'per technical license / month', 'Issue sync, commit/MR links, status mapping, and delivery traceability.'],
  ['Task & follow-up suite', '₹1,299', 'per license / month', 'Task board, callbacks, due dates, reminders, and automated follow-up chains.'],
  ['Document upload vault', '₹799', 'per license / month', 'Evidence uploads, secure attachments, retention rules, and audit-ready files.']
];

const amcPlans = [
  ['Essential AMC', '18% of annual license value', 'Bug fixes, helpdesk support, quarterly health check, minor patches, and SLA advisory.'],
  ['Professional AMC', '24% of annual license value', 'Priority support, monthly health reports, two enhancement releases, backup review, and admin enablement.'],
  ['Enterprise AMC', '30% of annual license value', 'Dedicated success manager, integration monitoring, DR drill support, security review, and quarterly roadmap workshop.']
];

const benchmarks = [
  ['Zendesk Suite', 'Starts around $55 per agent/month', 'Strong global support suite. Neo stays close in value while offering org-specific workflows, on-prem choice, and service-management customization.'],
  ['Freshdesk', 'Paid tiers start from about ₹999 per agent/month', 'Good entry-level helpdesk. Neo is positioned for deeper SLA, task, remote-office, document, and workflow governance.'],
  ['Jira Service Management', 'Standard starts around $19.04 per agent/month', 'Excellent ITSM and dev alignment. Neo adds simpler remote-office support flows and business-friendly customization.'],
  ['ServiceNow ITSM', 'Quote-based enterprise pricing', 'Powerful but heavier to implement. Neo focuses on faster rollout, focused ownership, and lower complexity for mid-enterprise teams.'],
  [brandName, 'Starts ₹4,199/license/month cloud or ₹39,999/license/year on-prem', 'Built for service management, task management, support operations, remote branches, vendors, documents, follow-ups, and customization.']
];

const whyNeo = [
  'Service-management workflows instead of only generic ticket logging.',
  'Works for any organization: head office, remote branches, field teams, departments, and vendors.',
  'Higher-value pricing while staying below many premium global-suite entry points.',
  'Cloud and on-prem choices with custom modules, roles, fields, reports, and integrations on request.',
  'Premium collaboration modules can be added gradually instead of forcing a bloated rollout.'
];

const lifecycle = ['Request', 'Validate', 'Assign', 'Work', 'Escalate', 'Resolve', 'Accept', 'Close'];

function SectionHeader({ eyebrow, title, children, centered = false }) {
  return (
    <div className={`sectionHeader ${centered ? 'centered' : ''}`}>
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      {children && <p>{children}</p>}
    </div>
  );
}

function DemoRequestPage() {
  const [form, setForm] = useState({ name: '', organization: '', email: '', users: '', deployment: 'Cloud Managed', notes: '' });
  const message = useMemo(() => {
    return [
      `Hi, I want to request a ${brandName} demo.`,
      `Name: ${form.name || '-'}`,
      `Organization: ${form.organization || '-'}`,
      `Email: ${form.email || '-'}`,
      `Estimated users/licenses: ${form.users || '-'}`,
      `Deployment preference: ${form.deployment}`,
      `Requirement: ${form.notes || '-'}`
    ].join('\n');
  }, [form]);

  const update = (event) => setForm((current) => ({ ...current, [event.target.name]: event.target.value }));

  return (
    <main className="requestPage">
      <nav className="nav requestNav">
        <a href="/" className="brand" aria-label="Neo Service Desk home">
          <span className="brandMark">NSD</span>
          <span><strong>{brandName}</strong><small>Service • Tasks • Support</small></span>
        </a>
        <a className="secondaryBtn" href="/">Back to website</a>
      </nav>
      <section className="requestHero reveal">
        <div>
          <p className="eyebrow">Demo request</p>
          <h1>See how Neo Service Desk fits your teams, offices, and support model.</h1>
          <p className="heroText">Share a few details and continue to Business WhatsApp with a pre-filled request. No phone number is displayed on the page.</p>
          <div className="requestHighlights">
            <span>Service management</span><span>Task management</span><span>Support operations</span><span>Custom workflows</span>
          </div>
        </div>
        <form className="contactForm requestForm">
          <label>Name<input name="name" value={form.name} onChange={update} type="text" placeholder="Your name" /></label>
          <label>Organization<input name="organization" value={form.organization} onChange={update} type="text" placeholder="Company / organization" /></label>
          <label>Business email<input name="email" value={form.email} onChange={update} type="email" placeholder="name@company.com" /></label>
          <label>Estimated users/licenses<input name="users" value={form.users} onChange={update} type="text" placeholder="Example: 50 users, 5 remote branches" /></label>
          <label>Deployment preference
            <select name="deployment" value={form.deployment} onChange={update}>
              <option>Cloud Managed</option>
              <option>On-Prem Enterprise</option>
              <option>Not sure yet</option>
            </select>
          </label>
          <label>Requirement<textarea name="notes" value={form.notes} onChange={update} placeholder="Service workflows, task management, support services, integrations, AMC, premium modules, timeline." /></label>
          <a className="primaryBtn requestSubmit" href={whatsappUrl(message)} target="_blank" rel="noreferrer">Continue on Business WhatsApp</a>
        </form>
      </section>
    </main>
  );
}

function LandingPage() {
  return (
    <main>
      <nav className="nav">
        <a href="#top" className="brand" aria-label="Neo Service Desk home">
          <span className="brandMark">NSD</span>
          <span>
            <strong>{brandName}</strong>
            <small>Service • Tasks • Support</small>
          </span>
        </a>
        <div className="navLinks">
          <a href="#features">Features</a>
          <a href="#pricing">Pricing</a>
          <a href="#benchmark">Benchmark</a>
          <a href="#amc">AMC</a>
          <a href="#contact">Contact</a>
        </div>
        <a className="navCta" href="/demo-request">Request demo</a>
      </nav>

      <section id="top" className="hero reveal">
        <div className="heroCopy">
          <p className="eyebrow">Service management for modern teams</p>
          <h1>A Unified Service Desk for Faster Support, Smarter Operations, and Seamless Collaboration.</h1>
          <p className="heroText">
            Neo Service Desk helps organizations track every request, manage work ownership, meet SLAs, and support remote branches without losing context.
          </p>
          <div className="heroActions">
            <a className="primaryBtn" href="/demo-request">Request a demo</a>
            <a className="secondaryBtn" href="#benchmark">Compare options</a>
          </div>
          <div className="trustRow">
            {stats.map(([value, label]) => (
              <div key={value}><strong>{value}</strong><span>{label}</span></div>
            ))}
          </div>
        </div>
        <div className="heroVisual orbitCard">
          <img src="/assets/neo-command-orbit.svg" alt="Custom Neo Service Desk command center illustration" />
          <div className="floatingCard pulseCard">
            <strong>Customizable on request</strong>
            <span>Workflows, fields, SLAs, dashboards, roles, branding, and integrations can be tailored.</span>
          </div>
        </div>
      </section>

      <section className="logoBand marquee" aria-label="Neo Service Desk highlights">
        <span>Service management</span><span>Task management</span><span>Support services</span><span>Remote branch support</span><span>SLA/TAT matrix</span><span>L1-L4 support</span><span>GitLab integration</span><span>Co-browsing</span><span>AMC support</span>
      </section>

      <section id="features" className="section reveal">
        <SectionHeader
          eyebrow="Feature depth"
          title="Built for teams that need clarity, ownership, and measurable support outcomes."
        >
          Neo Service Desk brings service management, task execution, collaboration, reporting, and governance into one professional workspace.
        </SectionHeader>
        <div className="featureGrid insightGrid">
          {featureInsights.map(([title, text]) => (
            <article className="insightCard" key={title}>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
        <div className="featureGrid denseGrid featureSpacing">
          {coreFeatures.map(([title, text], index) => (
            <article className="featureCard" key={title}>
              <span>{String(index + 1).padStart(2, '0')}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="dashboardShowcase reveal">
        <div>
          <p className="eyebrow">Operational command center</p>
          <h2>Dashboards that make the next action obvious.</h2>
          <p>
            Teams can see assigned work, pending actions, resolved totals, module queues, lifecycle stages,
            breached SLAs, support links, and quick actions from a focused command view.
          </p>
          <ul className="checkList">
            {whyNeo.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </div>
        <img src="/assets/neo-support-desk-dashboard.png" alt="Neo Service Desk dashboard screenshot" />
      </section>

      <section className="workflow section reveal">
        <SectionHeader eyebrow="Workflow" title="From service request to accountable closure." centered />
        <div className="timeline">{lifecycle.map((step) => <span key={step}>{step}</span>)}</div>
      </section>

      <section className="section premium reveal">
        <SectionHeader eyebrow="Premium modules" title="Add real-time collaboration when your support model is ready.">
          Activate advanced modules by team, department, role, or phase—without overloading the first rollout.
        </SectionHeader>
        <div className="premiumGrid">
          {premiumFeatures.map(([title, text]) => (
            <article key={title} className="premiumCard"><div className="premiumIcon">✦</div><h3>{title}</h3><p>{text}</p></article>
          ))}
        </div>
      </section>

      <section id="pricing" className="section pricing reveal">
        <SectionHeader eyebrow="Pricing" title="Premium positioning, still practical against global suites.">
          Pricing is indicative and can be customized on request based on users, main-office licenses, remote branches, integrations, hosting, and AMC scope.
        </SectionHeader>
        <div className="pricingGrid">
          {plans.map((plan) => (
            <article className="priceCard" key={plan.name}>
              <span className="planTag">{plan.tag}</span>
              <h3>{plan.name}</h3>
              <p>{plan.description}</p>
              <div className="price"><strong>{plan.price}</strong><span>{plan.unit}</span></div>
              <small>{plan.officePrice}</small>
              <small>{plan.setup}</small>
              <b>{plan.license}</b>
              <ul>{plan.includes.map((item) => <li key={item}>{item}</li>)}</ul>
              <a href="/demo-request">Request {plan.name} proposal</a>
            </article>
          ))}
        </div>
      </section>

      <section className="section reveal">
        <SectionHeader eyebrow="Premium add-ons" title="Advanced modules priced separately for better commercial flexibility." />
        <div className="tableWrap">
          <table>
            <thead><tr><th>Premium module</th><th>Price</th><th>Basis</th><th>What it adds</th></tr></thead>
            <tbody>{premiumPricing.map((row) => <tr key={row[0]}>{row.map((cell) => <td key={cell}>{cell}</td>)}</tr>)}</tbody>
          </table>
        </div>
      </section>

      <section id="benchmark" className="section benchmark reveal">
        <SectionHeader eyebrow="Benchmark" title="Why Neo Service Desk instead of a generic helpdesk?">
          Public pricing references are shown only as market signals; final commercial proposals should be validated before submission.
        </SectionHeader>
        <div className="tableWrap benchmarkTable">
          <table>
            <thead><tr><th>Software</th><th>Market pricing signal</th><th>Positioning</th></tr></thead>
            <tbody>{benchmarks.map((row) => <tr key={row[0]}>{row.map((cell) => <td key={cell}>{cell}</td>)}</tr>)}</tbody>
          </table>
        </div>
        <div className="sourceLinks">
          <a href="https://www.zendesk.com/pricing/" target="_blank" rel="noreferrer">Zendesk pricing</a>
          <a href="https://www.freshworks.com/freshdesk/pricing/" target="_blank" rel="noreferrer">Freshdesk pricing</a>
          <a href="https://www.atlassian.com/software/jira/service-management/pricing" target="_blank" rel="noreferrer">Jira Service Management pricing</a>
          <a href="https://www.servicenow.com/products/itsm/pricing.html" target="_blank" rel="noreferrer">ServiceNow ITSM pricing</a>
        </div>
      </section>

      <section id="amc" className="section reveal">
        <SectionHeader eyebrow="AMC" title="Maintenance plans for adoption, uptime, security, and continuous improvement.">
          AMC can be bundled into cloud commercials or contracted separately for on-prem and private deployments.
        </SectionHeader>
        <div className="amcGrid">
          {amcPlans.map(([name, price, details]) => <article className="amcCard" key={name}><h3>{name}</h3><strong>{price}</strong><p>{details}</p></article>)}
        </div>
      </section>

      <section id="demo" className="demoBlock reveal">
        <div>
          <p className="eyebrow">Demo preview</p>
          <h2>Show the real workflow: request, task, support, follow-up, and closure.</h2>
          <p>
            Use this area for a product walkthrough covering service requests, task boards, dashboards, chat, document uploads,
            follow-ups, GitLab handoff, and SLA reporting.
          </p>
          <a className="primaryBtn" href="/demo-request">Open demo request form</a>
        </div>
        <div className="videoPlaceholder"><button aria-label="Play demo placeholder">▶</button><span>Neo Service Desk product demo</span></div>
      </section>

      <section className="section testimonials reveal">
        <SectionHeader eyebrow="Feedback" title="Ready for customer proof after rollout." centered />
        <div className="testimonialGrid">
          {[
            ['Operations Lead', '“The team can see ownership, SLA status, pending tasks, and closure status without chasing updates.”'],
            ['IT Support Manager', '“Escalations are clearer, documents stay attached, and vendors work inside controlled boundaries.”'],
            ['Service Desk Agent', '“Quick actions, task follow-ups, and SLA views make daily support work much cleaner.”']
          ].map(([role, quote]) => <figure key={role}><blockquote>{quote}</blockquote><figcaption>{role}</figcaption></figure>)}
        </div>
      </section>

      <section id="contact" className="contact reveal">
        <div>
          <p className="eyebrow">Contact business</p>
          <h2>Discuss deployment, pricing, customization, AMC, and premium modules.</h2>
          <p>
            Continue to Business WhatsApp with a pre-filled enquiry. The website keeps the contact action clean and does not display a phone number.
          </p>
        </div>
        <div className="contactPanel">
          <h3>Start a business conversation</h3>
          <p>Ask for pricing, demo slots, remote branch rollout, task management, integrations, AMC, or custom workflows.</p>
          <a className="primaryBtn" href={whatsappUrl(businessMessage)} target="_blank" rel="noreferrer">Contact on Business WhatsApp</a>
          <a className="secondaryBtn" href="/demo-request">Open demo request form</a>
        </div>
      </section>

      <footer>
        <strong>{brandName}</strong>
        <span>Service management, task management, and support services for organizations that need accountable work.</span>
      </footer>
    </main>
  );
}

function App() {
  return window.location.pathname === '/demo-request' ? <DemoRequestPage /> : <LandingPage />;
}

createRoot(document.getElementById('root')).render(<App />);
