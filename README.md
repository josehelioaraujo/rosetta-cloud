# Rosetta Cloud

**Version 2.61** · **Versão 2.61** · [Changelog](CHANGELOG.md)

> Same cloud, another name — learn the equivalent services on AWS, Azure, and Google Cloud.
>
> **Live site: [rosetta-cloud.vercel.app](https://rosetta-cloud.vercel.app)**

**Rosetta Cloud** is an interactive, trilingual (English / Português / Español) course about **equivalent cloud services** on **AWS**, **Microsoft Azure**, and **Google Cloud** — 57 equivalences, 201 lessons, and 13 blueprints — side by side, step by step, with animated diagrams. System design is the bonus track: how those services come together to build a real system in each cloud.

The same idea has a different name in every cloud. A Kubernetes cluster is **AWS EKS**, **Azure AKS**, or **Google GKE**. Object storage is **AWS S3**, **Azure Blob Storage**, or **Google Cloud Storage**. Rosetta Cloud shows the concept once, animates how it behaves, and maps it to the service you would actually use in each cloud.

Google Cloud is everywhere: every lesson carries its Google Cloud card next to AWS and Azure, and Google services appear in blueprints, the bonus track, the map, and the table. Where a cloud has no native equivalent, the site says so.

![Rosetta Cloud tour](assets/tour.gif)

*A quick tour — home, the three-cloud map, an animated lesson, the mind map, the videocast, and the architecture translator. Try it live at [rosetta-cloud.vercel.app](https://rosetta-cloud.vercel.app) or watch the [MP4 version](assets/tour.mp4).*

## Why "Rosetta"?

In 1799, near the town of Rashid (Rosetta) in Egypt, soldiers found a stone carved with the same decree in three scripts: hieroglyphs, Demotic, and Ancient Greek. Because the Greek could be read, scholars could finally compare the three versions side by side — and in 1822 Jean-François Champollion used that comparison to decipher the hieroglyphs, unlocking ancient Egyptian writing.

Rosetta Cloud is named after that stone. The same service exists in three "languages" — AWS, Azure, and Google Cloud — and the site places the three versions side by side so you can translate from one cloud to another: AWS EKS ⇄ Azure AKS ⇄ Google GKE, AWS S3 ⇄ Azure Blob Storage ⇄ Google Cloud Storage, and so on. You do not need to relearn the cloud. You just need to translate the names.

Even the Rosetta Cast hosts carry the name: **Rose** is right there inside **Rose**tta, and **Peter** comes from the Greek *petros* — stone. **Rose + Peter, together, are the Rosetta Stone** — the two voices translating the clouds for you, episode after episode.

---

## Why this exists

If you know one cloud, you already know most of the other — you just do not know the names yet. Most cloud material teaches services in isolation: one provider, one console, one set of names.

Rosetta Cloud translates between them:

1. **Equivalent services first** — EKS ⇄ AKS ⇄ GKE, S3 ⇄ Blob Storage ⇄ Cloud Storage, Lambda ⇄ Azure Functions ⇄ Cloud Run functions.
2. **Animated diagram** — requests travel through the system, pods fail and recover, caches hit and miss, metrics change at every step.
3. **Bonus: system design applied** — load balancing, caching, queues, and read replicas, built with the services you just learned, in each cloud.

## What is inside

### Learn

The main track teaches equivalent services, organized by what each service does, with a folder sidebar, lesson progress, and animated step-by-step lessons:

| Module | Topics |
| --- | --- |
| **01. Run the application** | Kubernetes (AWS EKS ⇄ Azure AKS ⇄ Google GKE), virtual machines (AWS EC2 ⇄ Azure VM ⇄ Google Compute Engine), serverless (AWS Lambda ⇄ Azure Functions ⇄ Google Cloud Run functions) |
| **02. Store the data** | Object storage (AWS S3 ⇄ Azure Blob Storage ⇄ Google Cloud Storage), relational databases (AWS RDS ⇄ Azure SQL ⇄ Google Cloud SQL), NoSQL, cache |
| **03. Connect everything** | Virtual networks (AWS VPC ⇄ Azure VNet ⇄ Google VPC), messaging, identity, security |
| **Bonus. System design applied** | How a request travels, load balancing, caching, CDN, read replicas, queues — using the services above |

Highlights:

- **Equivalent services lessons** — AWS EKS ⇄ Azure AKS ⇄ Google GKE, AWS EC2 ⇄ Azure VM ⇄ Google Compute Engine, AWS S3 ⇄ Azure Blob Storage ⇄ Google Cloud Storage, AWS Lambda ⇄ Azure Functions ⇄ Google Cloud Run functions, AWS RDS ⇄ Azure SQL ⇄ Google Cloud SQL, AWS VPC ⇄ Azure VNet ⇄ Google VPC.
- **Bonus system design lessons** — animated diagrams with live metrics (request rate, latency, CPU, cache hit ratio) that change at every step.
- **EKS ⇄ AKS animation** — the same store running in both clusters across five scenes: normal traffic, a pod failure, automatic recovery, a traffic spike, and scaling from 2 to 5 replicas, with the Kubernetes YAML that drives it.

### Practice

- A 10-question quiz on cloud service equivalents, with explanations.
- Fourteen architecture challenges: given a scenario — including email deliverability, customer login, search, and WAF protection — pick the right building blocks in each cloud.

### Blueprints

Ready-made architectures, block by block, in the three clouds:

- E-commerce
- Real-time chat
- Video streaming
- Payment system
- Vacation rentals (Airbnb-style)
- Social media feed
- Rides and deliveries (Uber-style)
- Ticket sales
- Car rental
- Food delivery, iFood-style

### AI blueprints

- AI assistant with RAG
- Customer support with an AI agent
- Intelligent document processing

### Reference

- A searchable map of the main services across the three clouds: AWS ⇄ Azure ⇄ Google Cloud (57 equivalences).
- A complete equivalence table (57 equivalences) that can be filtered, copied as Markdown, and printed.
- An `aws` ⇄ `az` ⇄ `gcloud` CLI cheat sheet with copy buttons.

## Service equivalents at a glance

| Category | AWS | Azure | Google Cloud |
| --- | --- | --- | --- |
| Virtual machines | EC2 | Azure Virtual Machines | Compute Engine |
| Kubernetes | EKS | AKS | GKE |
| Containers | ECS / Fargate | Azure Container Apps / ACI | Cloud Run |
| Container registry | ECR | ACR | Artifact Registry |
| Serverless functions | Lambda | Azure Functions | Cloud Run functions |
| Object storage | S3 | Blob Storage | Cloud Storage |
| Relational database | RDS | Azure SQL Database | Cloud SQL |
| NoSQL | DynamoDB | Cosmos DB | Firestore / Bigtable |
| Cache | ElastiCache | Azure Cache for Redis | Memorystore |
| Virtual network | VPC | VNet | VPC |
| Load balancing | ELB / ALB | Azure Load Balancer | Cloud Load Balancing |
| DNS | Route 53 | Azure DNS | Cloud DNS |
| CDN | CloudFront | Azure Front Door | Cloud CDN |
| Identity | IAM | Microsoft Entra ID + RBAC | IAM |
| Secrets | Secrets Manager / KMS | Key Vault | Secret Manager / Cloud KMS |
| Monitoring | CloudWatch | Azure Monitor | Cloud Monitoring |
| Queues | SQS | Service Bus / Queue Storage | Cloud Tasks / Pub/Sub |
| Events | EventBridge | Event Grid | Eventarc |
| Streaming | Kinesis | Event Hubs | Pub/Sub / Dataflow |
| Data warehouse | Redshift | Synapse Analytics | BigQuery |
| Machine learning | SageMaker | Azure Machine Learning | Vertex AI |
| Infrastructure as code | CloudFormation | Bicep / ARM | Infrastructure Manager / Terraform |
| Dedicated connection | Direct Connect | ExpressRoute | Cloud Interconnect |

| Email | SES | Azure Communication Services | _no native equivalent_ |
| Push notifications | SNS | Notification Hubs | Firebase Cloud Messaging |
| User login | Cognito | Entra External ID | Firebase Auth |
| Search | OpenSearch | Azure AI Search | Vertex AI Search |
| WAF | AWS WAF | Azure WAF | Cloud Armor |
| Threat detection | GuardDuty | Defender for Cloud | Security Command Center |

Equivalences are approximate: the concept is the same, but each cloud has its own limits, pricing, and operational model. The lessons call out the differences that matter in practice.

## Languages

The full interface and course content are available in **English**, **Português (Brasil)**, and **Español**, switchable at any time from the sidebar.

## Tech stack

- **HTML, CSS, and vanilla JavaScript** — no framework, no build step.
- A light `index.html` (HTML, CSS, and the app logic) plus the course data split into classic scripts under `assets/data/` (`equivalencias.js`, `estrutura.js`, `system-design.js`, `episodios.js`, `videocast.js`, `changelog.js`, `i18n.js`), loaded before the main script — still no framework, no modules, and no backend, and each file stays well under hosting upload limits.
- Animated diagrams built with CSS/SVG-style blocks and request packets, respecting `prefers-reduced-motion`.
- Responsive layout: fixed course sidebar on desktop, drawer navigation on mobile.

## Run it locally

Clone the repository and serve it with any static server (the data files under `assets/data/` are loaded by `index.html`, so serve the folder rather than opening the file alone):

```bash
git clone https://github.com/josehelioaraujo/rosetta-cloud.git
cd rosetta-cloud
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Deploy

The site is a static page, so it deploys anywhere. It is set up for **Vercel**:

1. Import this repository into Vercel.
2. Keep the default settings — there is no build command and no output directory to configure.
3. Deploy. Every push to the main branch publishes a new version automatically.

## Project structure

```text
rosetta-cloud/
├── index.html   # the entire site: course, animations, quiz, blueprints, reference
├── assets/      # Open Graph image and Rosetta Cast episode audio (MP3)
├── CHANGELOG.md # version history
├── LICENSE      # MIT
└── README.md    # this file
```

## AI, open source, and observability

Separate folders cover AI services (AWS Bedrock ⇄ Azure OpenAI, AWS SageMaker ⇄ Azure Machine Learning, facial recognition, document intelligence, speech), open-source equivalents (PostgreSQL, Redis/Valkey, Kafka, Prometheus/Grafana), and observability (logs, traces with OpenTelemetry, alerts). Database engines — PostgreSQL, MySQL, and SQL Server — and a dedicated NoSQL lesson (AWS DynamoDB ⇄ Azure Cosmos DB) are included.

## Official links and references

Every service name marked with ↗ opens the official service page on its own cloud — in the three-cloud map, the equivalence table, lessons, blueprints, and the quiz. A searchable **References** page collects 42 sources: official cross-cloud comparisons, documentation and architecture centers, official blogs, classic books, open-source documentation, and the projects that inspired the format.

## Mind map

An Obsidian-style interactive graph shows all 57 equivalences at once, with services as nodes colored by cloud (AWS orange, Azure blue, Google Cloud green) around category hubs. Drag nodes, zoom, search a service, filter by cloud or category, and click a node to focus its neighborhood and open its equivalents, official page, and lesson. A **folder mind map** shows the whole site structure as a graph in the same sequence as the folders — equivalences first, then the bonus track (system design, EDA, distributed systems, microservices patterns, authentication, software architecture, DDD, GoF, software engineering principles, software engineering laws, observability and auditing, SRE, AI/open source/observability) and audio/video at the end — and the equivalence and GoF maps link to it. Clicking a folder lists its contexts, lessons, and episodes in video and audio, including the principles, laws, and observability episodes. Searching the equivalence map for **worm**, **kms**, **audit**, or **non-repudiation** lights up **AWS CloudTrail ⇄ Azure Activity Log ⇄ Google Cloud Audit Logs**, **AWS KMS ⇄ Azure Key Vault ⇄ Google Cloud KMS**, and immutable storage in **AWS S3 ⇄ Azure Blob Storage ⇄ Google Cloud Storage**, with links to the non-repudiation lesson, the observability guide, and episodes T1·E33–E35. In the GoF map, clicking a pattern opens its animated lesson and family episode right at the top of the panel.

## Word cloud

Rosetta Cloud, literally: a **word cloud** of curated terms — Kafka, Kubernetes, Saga, JWT, canary, Terraform, test pyramid, least surprise, design for failure, non-goals, timebox, WORM, hash chain, RED/USE metrics, masking, runbook, p99, FinOps, and the like, with no generic filler words. Term size follows how often it really appears in the content, including each episode interview cheat sheet, and color follows the theme. Click a word to list where it occurs — lessons, audio and video episodes, and blueprints — then click an item to jump straight to that subject. It lives on the home page and under Cheat sheets, in PT-BR, EN, and ES; the home cloud keeps SOLID, Conway's Law, cardinality, and non-repudiation visible.

## Light / Dark theme and concept folders

A Light ⇄ Dark selector sits in the top bar next to the language switcher and applies across lessons, blueprints, the mind map, and the changelog. Cache (AWS ElastiCache ⇄ Azure Cache for Redis ⇄ Google Memorystore) and the mind map are highlighted on the homepage. The system-design bonus is organized into concept folders — Fundamentals, Scale and load balancing, Storage and data, Messaging, Resilience, and Security — with 12 animated lessons.

## Google Cloud everywhere

Every lesson now carries the Google Cloud card next to AWS and Azure — Google GKE, Google Cloud Storage, Google Vertex AI — with the `gcloud` command and official page, and Google service names appear in folder and lesson titles, blueprint blocks, and the system-design bonus. Where Google Cloud has no native equivalent, the site says so. In the mind map, clicking a node goes straight to its page: the lesson when one exists, otherwise its highlighted row in the three-cloud map.

## Architecture translator, search, and interview mode

Paste or pick the services you use on one cloud and see the architecture translated to the other two, with official links, `aws`/`az`/`gcloud` commands, Markdown export, and a shareable link. Global search (Ctrl+K) finds lessons, services, blueprints, and references. Every lesson and page has a shareable hash link, and the site ships an Open Graph image for LinkedIn and WhatsApp. Interview mode is a timed multiple-choice simulator: 20 questions, 30 seconds each, score with level, mistake review linked to lessons, and a shareable result.

## Event-driven architecture (EDA)

A dedicated **Arquitetura EDA** folder covers event-driven architecture end to end: choreography vs. orchestration (saga patterns), events vs. commands, the transactional outbox, CDC, schema registry and versioned contracts, idempotency, DLQ/retry/replay, CQRS and event sourcing, and event observability — each lesson with an animated diagram, the equivalent services on the three clouds, and an interview angle. A **Cenários de uso** (use scenarios) subfolder grounds the concepts in seven real-world cases — e-commerce on Kafka, a real-time chatbot on RabbitMQ, delivery tracking, payments, notifications, telemetry/IoT, and streaming fraud detection. Every Rosetta Cast episode also carries a "real scenarios" section, and related-by-theme links connect lessons, scenarios, blueprints, and episodes. A big global search on the homepage returns grouped results across the whole site.

## Distributed systems and microservices

A **Sistemas Distribuídos e Microsserviços** folder adds nine animated lessons: BFF (backend for frontend) and API gateways, resilience and scalability patterns, strong vs. eventual consistency, the CAP and PACELC theorems, and sizing components from functional and non-functional requirements. Its centerpiece is an interactive **back-of-the-envelope calculator** in the style of Alex Xu's system design interviews: enter users/DAU, requests per user, read:write ratio, payload size, and retention, and it estimates average and peak QPS, throughput, storage per day and year, bandwidth, cache size, and suggested component counts — with presets for e-commerce, chat, feed, and delivery. The top bar got minimalist too: a sun/moon theme toggle, a language dropdown (PT-BR / EN / ES), and a clear segmented audio/video toggle. A **Protocolos de comunicação** subfolder inside it adds seven animated lessons — TCP, HTTP, WebSockets, webhooks, gRPC, and SSE — covering the concepts and where each protocol shines, cross-linked by theme and indexed by global search, in PT-BR, EN, and ES. A separate **Autenticação e autorização** folder covers the concepts and the identity services in the three clouds: authentication vs. authorization, session/cookie vs. stateless tokens, JWT anatomy, OAuth 2.0 (delegated authorization, not authentication), OpenID Connect, refresh-token rotation, RBAC × ABAC × ReBAC, SAML/corporate SSO, MFA and passkeys, and a which-one-to-use decision guide — with AWS Cognito/IAM ⇄ Azure Entra ID ⇄ Google Identity Platform, cross-linked by theme and indexed by global search, in PT-BR, EN, and ES.

## Software architecture

A bonus **Arquitetura de software** folder adds eight animated lessons — layered architecture, Clean Architecture, Hexagonal (ports and adapters), Onion, Vertical Slice, Modular Monolith, and CQRS, plus a which-one-to-use guide — each with a definition, where it shines, where it weighs, and an interview angle, in PT-BR, EN, and ES. Cloud-service equivalence stays the main track; architecture is the bonus.

## Domain-Driven Design

A bonus **Domain-Driven Design** folder adds ten animated lessons in two subfolders — strategic design (ubiquitous language, bounded contexts, context map, core/supporting/generic subdomains) and tactical design (entity, value object, aggregate and aggregate root, repository, domain services, domain events, factories) — plus an applied lesson solving a business problem end to end, where DDD shines, where it weighs, the trade-offs, and a when-to-use / when-not-to guide, in PT-BR, EN, and ES.

## Design Patterns (GoF)

A bonus **Design Patterns GoF** folder adds 24 animated lessons: the 23 classic Gang of Four patterns grouped by family — creational (Singleton, Factory Method, Abstract Factory, Builder, Prototype), structural (Adapter, Decorator, Facade, Proxy, Composite, Bridge, Flyweight), and behavioral (Strategy, Observer, Command, Template Method, Chain of Responsibility, State, Iterator, Mediator, Memento, Visitor, Interpreter) — plus a which-pattern-to-use guide, each with a definition, the scenario where it shines, and the trap of using it where it is not needed, in PT-BR, EN, and ES. A clickable **design-pattern mind map** shows every pattern as a node colored by family; clicking a node opens its definition, when to use it, and the link to its lesson. 

## Microservices patterns

A bonus **Padrões de microsserviços** (microservices patterns) folder gathers the patterns in one place, grouped by context in five subfolders — entry and boundary (API Gateway, BFF, Anti-Corruption Layer), data and consistency (Database per Service, Saga, Outbox, CQRS, Event Sourcing), communication and broker (Idempotent Consumer, pub/sub, competing consumers, request-reply, DLQ/retry), resilience (Circuit Breaker, Retry/Timeout/Backoff, Bulkhead, Health Check, Service Discovery), and migration and operations (Strangler Fig, Sidecar/Service Mesh, externalized configuration, tracing, consumer-driven contracts) — with 13 new animated lessons and links to the lessons that already existed in the EDA and distributed-systems folders, in PT-BR, EN, and ES. Rosetta Cast episodes are grouped by the same contexts: Saga, Outbox, and CQRS under data and consistency; messaging across the three clouds and EDA architecture under communication and broker.

## Software engineering principles

A bonus **Princípios de engenharia de software** (software engineering principles) folder adds 21 animated lessons in five contexts — SOLID in practice (one lesson per letter), simplicity (KISS, YAGNI, DRY and when repeating decouples better, premature optimization), how the pieces fit (cohesion and coupling, separation of concerns, composition over inheritance, the Law of Demeter, least astonishment), evolution and quality (refactoring, technical debt, the test pyramid), and distributed principles (the eight fallacies of distributed computing, design for failure, backpressure) — plus a which-principle-when guide. Theory only enters applied in practice: every lesson carries the anti-example, when not to apply it, the equivalent services on AWS, Azure, and Google Cloud, and an interview angle, in PT-BR, EN, and ES.

## Rosetta Cast podcast

A bonus **Leis da engenharia de software** (software engineering laws) folder adds 18 animated lessons in four contexts — organization and evolution (Conway, Brooks, Lehman, Gall), contracts and complexity (Hyrum, Postel, Tesler, Kernighan, with the Law of Demeter referenced from the principles folder), scale and limits (Amdahl, Pareto, Murphy, Moore), and decisions and incentives (Goodhart, Hofstadter, Parkinson, Zawinski, Linus) — plus a which-law-for-which-decision guide. Each law is taught as a decision tool for sizing and designing distributed systems: the question it answers, the warning sign, the trade-off, the equivalent services on AWS, Azure, and Google Cloud, and an interview angle, in PT-BR, EN, and ES.

A podcast mode organized by seasons. Season 1 is live with 48 episodes hosted by **Rose and Peter** — messaging with Kafka, the food-delivery blueprint, cache with Redis, Kubernetes across the three clouds, **Kafka or RabbitMQ?** (when to use each, framed for system design interviews), a **Vertical Slice** special on organizing code by feature instead of by layer,  **DDD sem enrolação** (DDD without the fluff), from bounded context to aggregate, **CAP and PACELC** — strong vs eventual consistency decided by the system requirements — the **Saga pattern**, orchestration vs choreography and compensating transactions, and the **Outbox pattern** — saving to the database and publishing the event in the same transaction, polling relay vs CDC, at-least-once delivery and the idempotent consumer, and **CQRS** — separating the write model from the read model, when the complexity pays off and when it is just two systems to maintain, and **Messaging across the three clouds** — where similar names mislead: queue, topic, and retry behave differently on AWS SQS/SNS/EventBridge/MSK, Azure Service Bus/Event Grid/Event Hubs, and Google Pub/Sub/Eventarc/Managed Kafka, and **GoF Creational patterns** — Singleton, Factory Method, Abstract Factory, Builder, and Prototype, with the scenario where each one shines and the trap of overusing it, and **EDA architecture** — event-driven architecture end to end: producer, broker, consumers, and each service owning its data, with the components mapped to AWS, Azure, and Google Cloud services, event schema versioning, idempotency, DLQ/retry, and observability, and **GoF Structural patterns** — Adapter, Decorator, Facade, Proxy, Composite, Bridge, and Flyweight, with the scenario where each one shines and the trap of overusing it, and **GoF Behavioral patterns** — Strategy, Observer, Command, Template Method, Chain of Responsibility, State, Iterator, Mediator, Memento, Visitor, and Interpreter, closing the three GoF families, and **The front door: Gateway or BFF?** — API Gateway as the doorman (routing, auth, rate limit, and versioning) vs BFF as the receptionist who assembles each screen, with Anti-Corruption Layer guarding the legacy boundary and the equivalent services on AWS, Azure, and Google Cloud, and **Database per Service** — each service owning its own database: why a shared database couples everything, how to query across services without joins (API composition, CQRS read models, and events), distributed transactions with Saga, and the equivalent managed databases on AWS, Azure, and Google Cloud, and **Event Sourcing** — when history is the product: storing every fact as an immutable event instead of overwriting state, rebuilding the present by replaying the past, projections and snapshots, and when the audit trail pays for the complexity, and **Idempotent Consumer and broker patterns** — the message arrived twice, now what: at-least-once delivery, dedup keys and inbox tables, pub/sub, competing consumers, request-reply, and DLQ/retry with backoff across AWS, Azure, and Google Cloud, and **Circuit Breaker, Retry, and Bulkhead** — when the neighbor falls, you do not fall with it: cascading failure, timeout as the first defense, retry with backoff and jitter without becoming a storm, a circuit breaker that opens and probes the way back, and bulkheads isolating what is critical, with the equivalent services on AWS, Azure, and Google Cloud, and **Strangler Fig** — migrating off the monolith without a big bang, route by route: a facade in front of the legacy, one route at a time moving to the new service, data in transition, and a date for the legacy to die, with the equivalent services on AWS, Azure, and Google Cloud, and **Sidecar and Service Mesh** — the neighbor that handles the network for you: the sidecar proxy taking over mTLS, retry, timeout, and telemetry, data plane and control plane, externalized configuration and tracing, and when the mesh is worth its weight, with the equivalent services on AWS, Azure, and Google Cloud, closing the five microservices-pattern contexts, and **Canary or blue-green?** — deploy without taking production down: releasing the new version to a few users first and measuring, versus two full environments and a switch, rolling, feature flags, A/B and shadow deploys, rollback as a feature, and the equivalent deploy services on AWS, Azure, and Google Cloud, opening the new SRE bonus folder (Terraform and IaC, Ansible, Helm, GitOps, CI/CD, deploy types, and SLI/SLO/error budget concepts), and **SOLID without the fluff** — the five letters applied in practice, from a service doing three jobs to swapping AWS SQS for Azure Service Bus or Google Pub/Sub without touching the domain, opening the new software engineering principles bonus folder, and **KISS, YAGNI, and DRY against overengineering** — simplicity as a design decision: build only what today needs, repeat a little when sharing couples services, and the equivalent services on AWS, Azure, and Google Cloud, and **Cohesion, coupling, and composition** — how the pieces fit: high cohesion inside the module or service, low and declared coupling between them (temporal, data, and contract), composition over inheritance in code and in services, the Law of Demeter and least astonishment, and when coupling is worth it for consistency or simplicity, with the equivalent services on AWS, Azure, and Google Cloud, and **The fallacies of distributed systems** — the eight classic false assumptions (the network is reliable, latency is zero, bandwidth is infinite, the network is secure, topology does not change, there is one administrator, transport cost is zero, and the network is homogeneous) applied to real systems, with timeouts, retries, idempotency, and observability mapped to AWS, Azure, and Google Cloud services, and **The laws that shape the architecture** — Conway (the architecture copies the team structure), Gall (a complex system that works evolved from a simple one that worked), Tesler (complexity does not disappear, it moves — including into managed cloud services), and Hyrum (every observable behavior of your API becomes a contract), opening the new software engineering laws bonus folder, and **The laws of scale** — Amdahl (parallelizing does not save the serial part: ten times the workers, half the time), Pareto (a few hot keys generate most of the traffic, so cache and CDN where it hurts), Murphy (whatever can fail will fail, so design for the fall), and Moore (hardware got cheaper for decades; today the win is right-sizing and managed services), and **The laws of evolution** — Brooks (adding people to a late project makes it later), Lehman (a living system rots without continuous evolution), Hofstadter (estimates run short even with a buffer), Parkinson (work and cloud bills expand to fill the time and budget available), and Zawinski (every internal platform tends to become a product), and **The laws of contracts and metrics** — Postel (be strict in what you send and tolerant in what you receive, without swallowing garbage in silence), Goodhart (when a metric becomes a target it stops measuring, so pair every SLO with a counter-metric), Linus (enough eyes make bugs shallow, so review and open source are quality mechanisms), Kernighan (debugging is twice as hard as writing the code, so write it simpler than your smartest day), and Demeter (talk only to your neighbors, so the BFF composes the screen without reaching through strangers), closing the software engineering laws folder, with the practical defense and the equivalent services on AWS, Azure, and Google Cloud, and **Logs and traces** — following one request end to end: structured logs instead of loose text, correlation IDs and trace context crossing services and queues, RED and USE metrics, trace sampling, and OpenTelemetry as the open standard, with AWS CloudWatch and AWS X-Ray, Azure Monitor and Azure Application Insights, and Google Cloud Logging and Google Cloud Trace, opening the new observability and audit bonus folder, and **The non-repudiation log** — proving afterwards that the record was not altered: who ordered it is the audit trail, non-repudiation proves the record did not change, with chained hashes, signing the root with AWS KMS, Azure Key Vault, and Google Cloud KMS, and immutable WORM storage in AWS S3 Object Lock, Azure Immutable Blob, and Google Cloud Bucket Lock, plus retention, legal hold, and personal-data masking, and **Observability without going broke** — cost, cardinality, and noise: when the signal bill passes the server, a user_id label becomes a series, head vs tail sampling keeps the reported error, hot vs cold retention tiers, and alerts that trigger an action instead of noise, closing the observability and audit folder, and **E-commerce at scale** — from click to confirmed order: Black Friday at midnight, the storefront holds but checkout times out, the last sneaker sells three hundred times and a customer is charged twice, so Rose and Peter draw the whole store — catalog, search, cache and CDN, cart, stock reservation without overselling, idempotent checkout, order with saga and outbox, notifications and the peak — with the piece for each role on AWS, Azure, and Google Cloud, opening the real-systems folder, and **Real-time chatbot** — millions of conversations without freezing: support opens at nine, a hundred thousand customers arrive at once, one person's message lands in another's conversation and whoever closed the app never gets the notice, so Rose and Peter draw the whole chat — WebSocket gateway and session, presence and routing, queue with ack and idempotent worker, order by server sequence, push for whoever is offline, NoSQL history and AI as an optional worker — with the piece for each role on AWS, Azure, and Google Cloud, and honesty where the equivalent does not exist, and **Payments: charge once, neither zero nor twice** — the customer clicks twice, checkout times out after charging, Pix confirms with the order already cancelled and finance does not reconcile with the provider, so Rose and Peter draw the whole payment system: idempotency key, intent and state machine, authorization and capture, Pix and card, anti-fraud, signed webhook, double-entry ledger, reconciliation, refund and chargeback — with the piece for each role on AWS, Azure, and Google Cloud, and honesty that the payment provider is external on all three clouds, and **URL shortener: the classic that shows up in every interview** — a two-hundred-character link becomes seven little letters, and one of them goes viral at a hundred thousand clicks per second, so Rose and Peter draw the whole shortener: base62 code with a counter, hash and collision handled, 301 or 302 redirect, cache and CDN on the hot path, click analytics without slowing the redirect, and abuse and expiry — with the piece for each role on AWS, Azure, and Google Cloud, opening the interview-classics folder, and **Rate limiter: guard the door without kicking out the good client** — one client hammers the API, a bot scrapes the catalog and the good customer gets a 429 in the middle of checkout, so Rose and Peter draw the whole limiter: token bucket, leaky bucket, fixed and sliding windows, counters in Redis with atomic scripts, 429 with Retry-After, fair limits per tenant and the edge vs origin decision — with the piece for each role on AWS, Azure, and Google Cloud, in the interview-classics folder, and **Notifications at scale: one fact, millions of alerts without becoming spam** — an order ships, a flight is delayed, a login code is requested, and millions of people need telling without it turning into spam, so Rose and Peter draw the whole system: fan-out separating the fact from delivery, per-channel queues with transactional priority, preferences, opt-out and quiet hours, idempotency keys with retry, backoff and DLQ so nobody is alerted twice, token buckets respecting each provider rate limit, and cost per alert making SMS the last resort — with the piece for each role on AWS, Azure, and Google Cloud, and honesty that Google Cloud sells no native email or SMS and no cloud sells the whole system ready-made, and **Search autocomplete: two letters, ten suggestions, zero waiting** — you type two letters and the box already offers ten suggestions before you finish the word, so Rose and Peter draw the whole autocomplete: the prefix trie that already knows the path, top-k precomputed at every node so nobody sorts on each keystroke, ranking by decayed frequency, trend recency and personal history at the edge, debounce with cache and CDN so the short prefix never crosses the ocean, sharding by prefix with an eye on the hot shard, and the index rebuilt from aggregated search logs with privacy and atomic swap — with the piece for each role on AWS, Azure, and Google Cloud (suggester search on AWS OpenSearch Service, Azure AI Search, and Google Vertex AI Search; cache on AWS ElastiCache, Azure Cache for Redis, and Google Memorystore; CDN on AWS CloudFront, Azure Front Door, and Google Cloud CDN; streaming logs on AWS Kinesis, Azure Event Hubs, and Google Pub/Sub), and honesty that the generic suggester exists on all three, but your catalog autocomplete with your ranking is sold ready-made by none, and **Unique ID generator: millions per second, none repeated** — every order, photo and message needs a name that never repeats, with hundreds of machines creating at once, so Rose and Peter draw the whole generator: random UUIDv4 against UUIDv7 and ULID with time up front, the 64-bit Snowflake with timestamp, worker and sequence (4,096 IDs per millisecond per worker), clock skew and rollback met with waiting or refusal instead of silent duplication, workers leased with expiry, order saving the B-tree index without creating the hot shard, and time and volume leakage separating a sortable internal ID from an opaque public identifier — with the piece for each role on AWS, Azure, and Google Cloud (generator on AWS Lambda/ECS/EKS, Azure Functions/Container Apps/AKS, and Google Cloud Run/GKE; worker lease on AWS DynamoDB, Azure Cosmos DB, and Google Firestore; database on AWS Aurora PostgreSQL, Azure SQL Database, and Google Cloud SQL/Spanner), and honesty that no cloud sells a ready-made Snowflake, and **Distributed cache: the answer kept close, without turning into a lie** — the viral product page takes a hundred thousand requests a minute and the database melts answering the same question, so Rose and Peter draw the whole distributed cache: cache-aside and hit ratio, consistent hashing with virtual nodes to rebalance without starting over, replication and failover when a node falls, hot key and cache stampede when everyone wants the same key, TTL with jitter and invalidation without races, and LRU/LFU eviction when memory fills — with the piece for each role on AWS, Azure, and Google Cloud (AWS ElastiCache, Azure Cache for Redis, and Google Memorystore), and honesty that none of them sells your invalidation policy ready-made, and **Drive-style storage: the whole file, without re-uploading the whole file** — you edit one line in a two-gigabyte document, offline on a plane, on two laptops, and share it with the whole team, so Rose and Peter draw the whole Drive-style storage: chunks with hash and dedup so only what changed travels, delta sync, metadata and versions as a tree of pointers, sync with a cursor and offline conflict without losing work, sharing and permissions a link does not replace, and presigned URL and multipart straight to object storage — with the piece for each role on AWS, Azure, and Google Cloud, and honesty that none of them sells the sync ready-made, and **Real-time leaderboard: millions of points, one live board** — the match ends, points pour in and the board has to change at once for millions of players, so Rose and Peter draw the whole leaderboard: a sorted set for the top-K, your own position and your neighbors already ordered in logarithmic time, ties with a declared rule, day/week/season windows as their own keys, idempotent writes with anti-fraud before adding, sharding by league with a merge at the top, and rebuild by replaying the durable facts when memory falls — with the piece for each role on AWS, Azure, and Google Cloud (AWS ElastiCache, Azure Cache for Redis, and Google Memorystore for order; AWS DynamoDB/Aurora, Azure Cosmos DB/Azure SQL, and Google Firestore/Cloud Spanner for facts; AWS Kinesis/MSK, Azure Event Hubs, and Google Pub/Sub for the stream), and honesty that no cloud sells the leaderboard ready-made, and **Metrics and logs at scale: the system that sees the system** — ten thousand servers spitting signals every few seconds and, at three in the morning, one question: what changed, where and since when, so Rose and Peter design the system that stores the signals: an agent with a buffer collecting by push and pull, early aggregation with cardinality under control, a time-partitioned TSDB, tiered retention with downsampling that preserves the peak, structured logs with an inverted index and symptom alerts with burn rate — with the piece for each role on AWS, Azure, and Google Cloud (AWS CloudWatch with AWS CloudWatch Logs and AWS CloudWatch Alarms, Azure Monitor with Azure Log Analytics and Azure Application Insights, and Google Cloud Monitoring with Google Cloud Logging; AWS CloudWatch Agent, Azure Monitor Agent, and Google Ops Agent collecting; AWS Managed Service for Prometheus, Azure Monitor managed Prometheus, and Google Managed Service for Prometheus for those who already speak Prometheus), and honesty that none of them designs your signal policy for you, and **Web crawler: reading the whole web without knocking anyone over** — billions of pages changing every day and a robot that must read them without becoming an attack, so Rose and Peter design the whole crawler: a BFS frontier with priority and aging, politeness with robots.txt and a per-domain clock, dedup of normalized URLs with a Bloom filter and content hash, link extraction with the raw page kept for reprocessing, adaptive recrawl for freshness and the infinite-calendar traps — with the piece for each role on AWS, Azure, and Google Cloud (AWS SQS, Azure Queue Storage, and Google Cloud Pub/Sub in the frontier queue; AWS Lambda, Azure Functions, and Google Cloud Run visiting and extracting; AWS S3, Azure Blob Storage, and Google Cloud Storage keeping the raw pages), and honesty that no cloud sells a ready-made crawler or its manners — recorded in PT-BR, English, and Español, with chapters, transcripts, playback speed, and MP3 download. Future seasons list upcoming topics, each with an "I want this episode" button, and a suggestion form opens a pre-filled GitHub issue.

## Videocast and YouTube kit

Rosetta Cast also plays as a videocast: a NotebookLM-style Watch mode with a 16:9 stage, animated scenes synced to the narration, captions, clickable chapters, and fullscreen. Each episode ships a YouTube kit — title, description, chapters, an .srt subtitle file, and a thumbnail — so it can be published as a video.

## Roadmap

- [x] Equivalent cloud services as the main track, with system design as the bonus track
- [x] Three-cloud service map: AWS ⇄ Azure ⇄ Google Cloud
- [x] Animated system design lessons with AWS ⇄ Azure ⇄ Google Cloud equivalents
- [x] Equivalent services lessons (EKS ⇄ AKS, EC2 ⇄ VM, S3 ⇄ Blob, Lambda ⇄ Functions, RDS ⇄ Azure SQL, VPC ⇄ VNet)
- [x] EKS ⇄ AKS failure-and-scaling animation
- [x] Course structure: Learn, Practice, Blueprints, Reference
- [x] English / Português (Brasil) / Español language switcher
- [x] Thirteen blueprints: ten system blueprints (e-commerce, chat, streaming, payments, vacation rentals, social feed, rides and deliveries, ticket sales, car rental, food delivery) and three AI blueprints (RAG assistant, AI support agent, intelligent documents)
- [x] Google Cloud in every lesson, blueprint, and bonus track

What comes next lives in [Future features](#future-features) below.

## Future features

Planned directions, in roughly the order they add value. These are roadmap items, not promised dates:

- **Q&A assistant** — a tutor inside the site that answers questions from the course content itself and cites the lesson each answer came from, so every reply points back to the material.
- **Saved progress + spaced-repetition flashcards** — progress that persists across sessions, with flashcards that resurface equivalences right before you would forget them.
- **Adaptive interview simulator with voice** — interview mode that adjusts difficulty to your answers and can be practiced out loud, like a real system design conversation.
- **Cost comparator across clouds** — the same architecture priced on AWS, Azure, and Google Cloud, side by side.
- **Architecture diagram export** — export blueprints and translator results as Mermaid or PNG to reuse in documents and interviews.
- **Custom domain** — a dedicated domain for the project.
- **YouTube channel** — Rosetta Cast episodes published as video, season by season.
- **Community suggestions with voting** — topic suggestions from readers, voted on to decide what gets built next.

## Contributing

Corrections, new lessons, and better equivalences are welcome. If you spot a service mapping that is misleading in practice, open an issue describing the scenario — the goal is accuracy for people who will run these systems in production.

## Author

**Hélio Andrade** — Sr. Software Engineer working with .NET Core, C#, microservices, and Azure/AKS.

- GitHub: [@josehelioaraujo](https://github.com/josehelioaraujo)
- LinkedIn: [Hélio Andrade](https://www.linkedin.com/in/helio-andrade-b8b5517/)

## License

Released under the [MIT License](LICENSE). Copyright © 2026 Hélio Andrade.

## Inspiration

The visual interface and step-by-step animated lesson format were inspired by [Designed to Scale](https://designed-to-scale.vercel.app/). Rosetta Cloud applies that format to a different question: how does the same system look in each cloud?

---

# Rosetta Cloud (Português)

> Mesma nuvem, outro nome — aprenda os serviços equivalentes na AWS, na Azure e no Google Cloud.
>
> **Site ao vivo: [rosetta-cloud.vercel.app](https://rosetta-cloud.vercel.app)**

O **Rosetta Cloud** é um curso interativo e trilíngue (inglês / português / espanhol) sobre os **serviços equivalentes** da **AWS**, da **Microsoft Azure** e do **Google Cloud** — 57 equivalências, 201 lições e 13 plantas — lado a lado, passo a passo, com diagramas animados. O system design é a trilha bônus: como esses serviços se juntam pra montar um sistema de verdade em cada nuvem.

A mesma ideia tem um nome diferente em cada nuvem. Um cluster Kubernetes é **AWS EKS**, **Azure AKS** ou **Google GKE**. Armazenamento de objetos é **AWS S3**, **Azure Blob Storage** ou **Google Cloud Storage**. O Rosetta Cloud mostra o conceito uma vez, anima o comportamento dele e mapeia para o serviço que você realmente usaria em cada nuvem.

O Google Cloud está em tudo: cada lição traz o cartão do Google ao lado de AWS e Azure, e os serviços dele aparecem nas plantas, no bônus, no mapa e na tabela. Onde uma nuvem não tem equivalente nativo, o site diz isso.

## O que tem dentro

- **Aprender** — trilha principal de serviços equivalentes (Rodar a aplicação, Guardar os dados, Conectar tudo) e trilha bônus de system design aplicado, com pastas na barra lateral, progresso e lições animadas passo a passo.
- **Prática** — quiz com 10 perguntas e 14 desafios de arquitetura.
- **Plantas** — treze arquiteturas prontas: dez de sistema (e-commerce, chat em tempo real, streaming, pagamentos, aluguel por temporada, feed social, corridas e entregas, venda de ingressos, aluguel de carros e delivery de comida) e três com IA (assistente com RAG, atendimento com agente e documentos inteligentes), bloco a bloco nas três nuvens.
- **Resumos** — mapa pesquisável dos principais serviços das três nuvens (AWS ⇄ Azure ⇄ Google Cloud), tabela completa com 57 equivalências, cheat sheet dos comandos `aws`, `az` e `gcloud`, mapas mentais das equivalências, das pastas e do GoF, e nuvem de palavras com termos curados de Princípios, Leis e Observabilidade e auditoria.

Destaques: lições de serviços equivalentes (AWS EKS ⇄ Azure AKS ⇄ Google GKE, AWS S3 ⇄ Azure Blob Storage ⇄ Google Cloud Storage, AWS Lambda ⇄ Azure Functions ⇄ Google Cloud Run functions), a animação do EKS ⇄ AKS mostrando falha de pod, recuperação automática e escala de 2 para 5 réplicas, e o bônus de system design com métricas ao vivo.

## Por que "Rosetta"?

Em 1799, perto da cidade de Rashid (Roseta), no Egito, soldados encontraram uma pedra com o mesmo decreto gravado em três escritas: hieróglifos, demótico e grego antigo. Como o grego podia ser lido, foi possível comparar as três versões lado a lado — e em 1822 Jean-François Champollion usou essa comparação para decifrar os hieróglifos, destravando a escrita do Egito antigo.

O Rosetta Cloud leva o nome dessa pedra. O mesmo serviço existe em três "línguas" — AWS, Azure e Google Cloud — e o site coloca as três versões lado a lado para você traduzir de uma nuvem para a outra: AWS EKS ⇄ Azure AKS ⇄ Google GKE, AWS S3 ⇄ Azure Blob Storage ⇄ Google Cloud Storage, e assim por diante. Você não precisa reaprender a nuvem. Só traduzir os nomes.

Até os apresentadores do Rosetta Cast carregam o nome: **Rose** está dentro de **Rose**tta, e **Peter** vem do grego *petros* — pedra. **Rose + Peter, juntos, são a Pedra de Roseta** — as duas vozes traduzindo as nuvens pra você, episódio após episódio.

A Temporada 1 do Rosetta Cast tem 48 episódios com **Rose e Peter**, incluindo **Kafka ou RabbitMQ?** — quando usar cada um, no formato que cai em entrevista de system design — um especial de **Vertical Slice**, sobre organizar o código por funcionalidade em vez de por camada,  **DDD sem enrolação**, do bounded context ao agregado, **CAP e PACELC**, consistência forte × eventual conforme os requisitos do sistema, o **padrão Saga**, orquestração × coreografia e transações compensatórias, e o **padrão Outbox** — salvar no banco e publicar o evento na mesma transação, relay por polling × CDC, entrega pelo menos uma vez e consumidor idempotente, e o **CQRS** — separar o modelo de escrita do modelo de leitura, quando a complexidade compensa e quando é só dois sistemas para manter, e **Mensageria nas três nuvens** — onde o nome parecido engana: fila, tópico e retry têm comportamentos diferentes em AWS SQS/SNS/EventBridge/MSK, Azure Service Bus/Event Grid/Event Hubs e Google Pub/Sub/Eventarc/Managed Kafka, e **GoF Criacionais** — Singleton, Factory Method, Abstract Factory, Builder e Prototype, com o cenário onde cada um brilha e a armadilha do uso desnecessário, e **Arquitetura EDA** — arquitetura orientada a eventos de ponta a ponta: produtor, broker, consumidores e cada serviço dono dos seus dados, com os componentes encaixados nos serviços de AWS, Azure e Google Cloud, schema de evento versionado, idempotência, DLQ/retry e observabilidade, e **GoF Estruturais** — Adapter, Decorator, Facade, Proxy, Composite, Bridge e Flyweight, com o cenário onde cada um brilha e a armadilha do uso desnecessário, e **GoF Comportamentais** — Strategy, Observer, Command, Template Method, Chain of Responsibility, State, Iterator, Mediator, Memento, Visitor e Interpreter, fechando as três famílias do GoF, e **A porta de entrada: Gateway ou BFF?** — API Gateway como porteiro (roteamento, autenticação, rate limit e versionamento) × BFF como recepcionista que monta cada tela, com a Anti-Corruption Layer protegendo a fronteira do legado e os serviços equivalentes em AWS, Azure e Google Cloud, e **Database per Service: cada serviço com seu banco, e aí?** — por que banco compartilhado acopla tudo, como consultar entre serviços sem join (composição via API, modelos de leitura CQRS e eventos), transações distribuídas com Saga e os bancos gerenciados equivalentes em AWS, Azure e Google Cloud, e **Event Sourcing** — quando a história é o produto: guardar cada fato como evento imutável em vez de sobrescrever o estado, reconstruir o presente reproduzindo o passado, projeções e snapshots, e **Idempotent Consumer e padrões de broker** — a mensagem chegou duas vezes, e agora: entrega pelo menos uma vez, chave de dedup e tabela inbox, pub/sub, competing consumers, request-reply e DLQ/retry com backoff nas três nuvens, e **Circuit Breaker, Retry e Bulkhead** — quando o vizinho cai, você não cai junto: falha em cascata, timeout como primeira defesa, retry com backoff e jitter sem virar tempestade, circuit breaker que abre e testa a volta, e bulkhead isolando o que é crítico, com os serviços equivalentes em AWS, Azure e Google Cloud, e **Strangler Fig** — migrar do monolito sem big bang, rota a rota: fachada na frente do legado, uma rota por vez pro serviço novo, dados na transição e data pro legado morrer, com os serviços equivalentes em AWS, Azure e Google Cloud, e **Sidecar e Service Mesh** — o vizinho que cuida da rede por você: o proxy sidecar assumindo mTLS, retry, timeout e telemetria, data plane e control plane, configuração externalizada e tracing, e quando a malha vale o peso, com os serviços equivalentes em AWS, Azure e Google Cloud, fechando os cinco contextos dos padrões de microsserviços. A pasta bônus **Design Patterns GoF** traz 24 lições — os 23 padrões clássicos agrupados por família (criacionais, estruturais e comportamentais) mais um guia de qual padrão usar — e um mapa mental clicável dos padrões, com definição e quando usar ao clicar em cada nó. A pasta bônus de **Domain-Driven Design** traz 10 lições — conceitos estratégicos e táticos, um problema de negócio resolvido de ponta a ponta, onde o DDD brilha, onde pesa e os trade-offs. A pasta bônus **Padrões de microsserviços** reúne os padrões num lugar só, agrupados por contexto em cinco subpastas — entrada e fronteira, dados e consistência, comunicação e broker, resiliência e migração e operação — com 13 lições novas e links pras lições que já existiam nas pastas de EDA e sistemas distribuídos; os episódios do Rosetta Cast seguem os mesmos contextos. A pasta bônus **SRE** traz 16 lições novas agrupadas por contexto — ferramentas (Terraform e IaC, Ansible, Helm, GitOps com Argo CD e CI/CD nas três nuvens), tipos de deploy (canary, blue-green, rolling, recreate, feature flags, A/B e shadow, com o guia qual usar) e conceitos SRE (SLI, SLO, SLA e error budget, toil, postmortem sem culpa, chaos engineering e incidentes/on-call) — e o episódio **Canary ou blue-green?**, deploy sem derrubar produção, com os serviços equivalentes em AWS, Azure e Google Cloud. A pasta bônus **Princípios de engenharia de software** traz 21 lições em cinco contextos — SOLID na prática, simplicidade (KISS, YAGNI, DRY), como as peças se encaixam (coesão, acoplamento, composição), evolução e qualidade e princípios distribuídos — sempre com anti-exemplo, quando não aplicar e os serviços das três nuvens, mais os episódios **SOLID sem enrolação**, **KISS, YAGNI e DRY contra overengineering**, **Coesão, acoplamento e composição: como as peças se encaixam** e **As falácias dos sistemas distribuídos** — as oito suposições falsas clássicas (a rede é confiável, a latência é zero, a banda é infinita, a rede é segura, a topologia não muda, existe um administrador, o custo de transporte é zero e a rede é homogênea) aplicadas a sistemas reais, com timeout, retry, idempotência e observabilidade nos serviços das três nuvens. A pasta bônus **Leis da engenharia de software** traz 18 lições em quatro contextos — organização e evolução (Conway, Brooks, Lehman, Gall), contratos e complexidade (Hyrum, Postel, Tesler, Kernighan, com a Lei de Deméter referenciada da pasta de princípios), escala e limites (Amdahl, Pareto, Murphy, Moore) e decisão e incentivos (Goodhart, Hofstadter, Parkinson, Zawinski, Linus) — mais um guia de qual lei usar em qual decisão, sempre com a pergunta que a lei responde, o sinal de alerta, o trade-off e os serviços das três nuvens. O episódio **As leis que desenham a arquitetura** abre a pasta com Conway, Gall, Tesler e Hyrum aplicados a decisões arquiteturais reais. O episódio **Leis da escala** segue com Amdahl (paralelizar não salva a parte serial: dez vezes mais workers, metade do tempo), Pareto (poucas chaves quentes geram a maior parte do tráfego, cache e CDN onde dói), Murphy (o que pode falhar, falha: design para a queda) e Moore (o hardware barateou por décadas; hoje o ganho está no right-sizing e nos serviços gerenciados), com os serviços equivalentes em AWS, Azure e Google Cloud. O episódio **Leis da evolução** segue com Brooks (adicionar gente a projeto atrasado atrasa mais), Lehman (sistema vivo apodrece sem evolução contínua), Hofstadter (a estimativa fica curta mesmo com buffer), Parkinson (o escopo e a fatura da nuvem enchem o prazo e o orçamento) e Zawinski (toda plataforma interna tende a virar produto), com a defesa prática e os serviços equivalentes nas três nuvens. O episódio **Leis dos contratos e das métricas** fecha a pasta com Postel (rigoroso no que envia, tolerante no que recebe, sem engolir lixo em silêncio), Goodhart (métrica que vira meta para de medir: SLO sempre em par com uma contramétrica), Linus (olhos suficientes deixam os bugs rasos: revisão e open source como mecanismo de qualidade), Kernighan (depurar é duas vezes mais difícil que escrever, então escreva mais simples que o seu dia mais esperto) e Deméter (fale só com os vizinhos: o BFF compõe a tela sem atravessar estranhos), com a defesa prática e os serviços equivalentes em AWS, Azure e Google Cloud. A pasta bônus **Observabilidade e auditoria** traz 16 lições em três contextos — rastrear a operação (log estruturado, correlation ID e trace context, métricas RED e USE, sampling de traces e OpenTelemetry), prova e confiança (audit trail, log de não repúdio com hash encadeado, assinatura e armazenamento imutável, retenção e legal hold, mascaramento de dado pessoal e LGPD) e custo e ruído (cardinalidade, tail sampling, tiers de retenção e alerta acionável) — sempre com a pergunta de decisão, o sinal de alerta, o trade-off e os serviços das três nuvens. O episódio **Logs e traces: seguir uma requisição de ponta a ponta** abre a pasta com log estruturado em vez de texto solto, correlation ID atravessando serviços e fila, e AWS CloudWatch e AWS X-Ray, Azure Monitor e Azure Application Insights e Google Cloud Logging e Google Cloud Trace. O episódio **Log de não repúdio: provar depois que o registro não foi alterado** segue no contexto prova e confiança: audit trail responde quem mandou, não repúdio prova que o registro não mudou, com hash encadeado, assinatura da raiz com AWS KMS, Azure Key Vault e Google Cloud KMS e armazenamento imutável WORM em AWS S3 Object Lock, Azure Immutable Blob e Google Cloud Bucket Lock, mais retenção, legal hold e mascaramento de dado pessoal. O episódio **Observabilidade sem falir: custo, cardinalidade e ruído** fecha a pasta pelo bolso: quando a fatura de sinal passa o servidor, label com user_id vira série, head × tail sampling guarda o erro relatado, retenção quente × fria e alerta que aciona ação em vez de ruído, com as alavancas equivalentes nas três nuvens. A pasta **Sistemas reais** abre com o episódio **E-commerce em escala: do clique ao pedido confirmado**: meia-noite de Black Friday, a vitrine aguenta mas o checkout dá timeout, o último tênis é vendido trezentas vezes e o cliente é cobrado duas — catálogo, busca, cache e CDN, carrinho, reserva de estoque sem overselling, checkout com pagamento idempotente, pedido com saga e outbox, notificação e o pico, com a peça de cada papel na AWS, na Azure e no Google Cloud. O episódio **Chatbot em tempo real: milhões de conversas sem travar** segue na pasta: o suporte abre às nove, cem mil clientes entram ao mesmo tempo, a mensagem de um aparece na conversa de outro e quem fechou o app nunca recebe o aviso — gateway WebSocket e sessão, presença e roteamento, fila com ack e worker idempotente, ordem pela sequência do servidor, push para quem está offline, histórico NoSQL e a IA como worker opcional, com a peça de cada papel na AWS, na Azure e no Google Cloud, e a honestidade onde o equivalente não existe. O episódio **Pagamentos: cobrar uma vez, nem zero nem duas** segue na pasta: o cliente clica duas vezes, o checkout dá timeout depois de cobrar, o Pix confirma com o pedido já cancelado e o financeiro não fecha com o provedor — chave de idempotência, intenção e máquina de estados, autorização e captura, Pix e cartão, antifraude, webhook assinado, ledger de partidas dobradas, reconciliação, estorno e chargeback, com a peça de cada papel na AWS, na Azure e no Google Cloud, e a honestidade de que o provedor de pagamento é externo nas três nuvens. A pasta **Clássicos de entrevista** abre com o episódio **Encurtador de URL: o clássico que cai em toda entrevista**: um link de duzentos caracteres vira sete letrinhas e um deles viraliza com cem mil cliques por segundo — código em base62 com contador, hash e colisão tratados, redirect 301 ou 302, cache e CDN no caminho quente, analytics de cliques sem travar o redirect, abuso e expiração, com a peça de cada papel na AWS, na Azure e no Google Cloud. O episódio **Rate limiter: proteger a porta sem expulsar o cliente bom** segue na pasta: um cliente martela a API, um robô raspa o catálogo e o cliente bom recebe 429 no meio do checkout — token bucket, leaky bucket, janelas fixa e deslizante, contadores no Redis com script atômico, 429 com Retry-After, limites justos por tenant e a decisão borda × origem, com a peça de cada papel na AWS, na Azure e no Google Cloud. O episódio **Notificações em escala: um fato, milhões de avisos sem virar spam** segue na pasta: o pedido sai para entrega, o voo atrasa, o código de login é pedido e milhões de pessoas precisam ser avisadas sem virar spam — fan-out separando o fato da entrega, filas por canal com prioridade pro transacional, preferências, opt-out e horário silencioso, chave de idempotência com retry, backoff e DLQ pra não avisar duas vezes, token bucket respeitando o rate limit de cada provedor e o custo por aviso fazendo do SMS o último recurso, com a peça de cada papel na AWS, na Azure e no Google Cloud, e a honestidade de que e-mail e SMS nativos o Google Cloud não vende e o sistema inteiro nenhuma nuvem vende pronto. O episódio **Busca com autocomplete: duas letras, dez sugestões, zero espera** segue na pasta: você digita duas letras e a caixa já oferece dez sugestões antes de terminar a palavra — trie de prefixos em memória, top-k pré-computado em cada nó pra ninguém ordenar a cada tecla, ranking por frequência com decaimento, recência da tendência e histórico pessoal na borda, debounce com cache e CDN, sharding por prefixo com olho no shard quente e índice reconstruído dos logs de busca agregados, com privacidade e troca atômica, com a peça de cada papel na AWS, na Azure e no Google Cloud (busca com suggester no AWS OpenSearch Service, no Azure AI Search e no Google Vertex AI Search; cache no AWS ElastiCache, no Azure Cache for Redis e no Google Memorystore; CDN no AWS CloudFront, no Azure Front Door e no Google Cloud CDN; logs em fluxo no AWS Kinesis, no Azure Event Hubs e no Google Pub/Sub), e a honestidade de que o suggester genérico existe nas três, mas o autocomplete do seu catálogo, com o seu ranking, nenhuma nuvem vende pronto. O episódio **Gerador de IDs únicos: milhões por segundo, nenhum repetido** segue na pasta: cada pedido, foto e mensagem precisa de um nome que nunca se repete, com centenas de máquinas criando ao mesmo tempo — UUIDv4 aleatório contra UUIDv7 e ULID com o tempo na frente, Snowflake de 64 bits com timestamp, worker e sequência (4.096 IDs por milissegundo por worker), clock skew e rollback com espera ou recusa em vez de duplicar em silêncio, worker alugado com lease, ordem salvando o índice B-tree sem criar o shard quente e o vazamento de tempo e volume que separa ID interno ordenável de identificador público opaco, com a peça de cada papel na AWS, na Azure e no Google Cloud (gerador em AWS Lambda/ECS/EKS, Azure Functions/Container Apps/AKS e Google Cloud Run/GKE; lease do worker em AWS DynamoDB, Azure Cosmos DB e Google Firestore; banco em AWS Aurora PostgreSQL, Azure SQL Database e Google Cloud SQL/Spanner), e a honestidade de que nenhuma nuvem vende um Snowflake pronto. O episódio **Cache distribuído: a resposta guardada perto, sem virar mentira** segue na pasta: a página do produto viral recebe cem mil pedidos por minuto e o banco derrete respondendo a mesma pergunta — cache-aside e hit ratio, consistent hashing com virtual nodes para repartir sem recomeçar, replicação e failover quando o nó cai, hot key e cache stampede quando todo mundo quer a mesma chave, TTL com jitter e invalidação sem corrida e eviction LRU e LFU quando a memória enche, com a peça de cada papel na AWS, na Azure e no Google Cloud (AWS ElastiCache, Azure Cache for Redis e Google Memorystore), e a honestidade de que nenhuma delas vende a sua política de invalidação pronta. O episódio **Armazenamento tipo Drive: o arquivo inteiro, sem reenviar o arquivo inteiro** segue na pasta: você edita uma linha num documento de dois gigabytes, no avião, em dois laptops, e compartilha com a equipe inteira — chunks com hash e dedup para só viajar o que mudou, delta sync, metadados e versões como árvore de ponteiros, sincronização com cursor e conflito offline sem perder trabalho, compartilhamento e permissões que o link não substitui e presigned URL e multipart direto para o object storage, com a peça de cada papel na AWS, na Azure e no Google Cloud, e a honestidade de que nenhuma delas vende a sincronização pronta. O episódio **Ranking em tempo real: milhões de pontos, um placar vivo** segue na pasta: a partida termina, os pontos entram e o placar muda na hora para milhões de jogadores — sorted set para o top-K, a sua posição e os vizinhos já ordenados em tempo logarítmico, empate com regra declarada, janelas do dia, da semana e da temporada como chaves próprias, escrita idempotente com anti-fraude antes de somar, sharding por liga com fusão no topo e reconstrução por replay dos fatos duráveis quando a memória cair, com a peça de cada papel na AWS, na Azure e no Google Cloud (AWS ElastiCache, Azure Cache for Redis e Google Memorystore na ordem; AWS DynamoDB/Aurora, Azure Cosmos DB/Azure SQL e Google Firestore/Cloud Spanner no fato; AWS Kinesis/MSK, Azure Event Hubs e Google Pub/Sub no fluxo), e a honestidade de que nenhuma delas vende o ranking pronto. O episódio **Métricas e logs em escala: o sistema que enxerga o sistema** segue na pasta: dez mil servidores cuspindo sinal a cada poucos segundos e, às três da manhã, uma pergunta só — o que mudou, onde e desde quando — então Rose e Peter projetam o sistema que guarda os sinais: agente com buffer coletando por push e pull, agregação cedo com cardinalidade sob controle, TSDB particionado por tempo, retenção em camadas com downsampling que preserva o pico, log estruturado com índice invertido e alerta sobre sintoma com taxa de queima, com a peça de cada papel na AWS, na Azure e no Google Cloud (AWS CloudWatch com AWS CloudWatch Logs e AWS CloudWatch Alarms, Azure Monitor com Azure Log Analytics e Azure Application Insights e Google Cloud Monitoring com Google Cloud Logging; AWS CloudWatch Agent, Azure Monitor Agent e Google Ops Agent coletando; AWS Managed Service for Prometheus, Azure Monitor managed Prometheus e Google Managed Service for Prometheus para quem já fala Prometheus), e a honestidade de que nenhuma delas desenha a sua política de sinal por você. O episódio **Web crawler: ler a web inteira sem derrubar ninguém** segue na pasta: bilhões de páginas mudando todo dia e um robô que precisa lê-las sem virar ataque — frontier em BFS com prioridade e envelhecimento, politeness com robots.txt e relógio por domínio, dedup de URL normalizada com Bloom filter e hash de conteúdo, extração de links com o bruto guardado para reprocessar, recrawl adaptativo pelo frescor e as armadilhas do calendário infinito, com a peça de cada papel na AWS, na Azure e no Google Cloud (AWS SQS, Azure Queue Storage e Google Cloud Pub/Sub na fila da frontier; AWS Lambda, Azure Functions e Google Cloud Run visitando e extraindo; AWS S3, Azure Blob Storage e Google Cloud Storage guardando o bruto), e a honestidade de que nenhuma nuvem vende o crawler pronto, nem a educação dele. Agora são 201 lições e 48 episódios.

## Como rodar

```bash
git clone https://github.com/josehelioaraujo/rosetta-cloud.git
cd rosetta-cloud
python3 -m http.server 8000
```

Depois abra `http://localhost:8000`. Não há build nem framework: um `index.html` leve (HTML, CSS e a lógica) carrega os dados do curso de scripts clássicos em `assets/data/` (`equivalencias.js`, `estrutura.js`, `system-design.js`, `episodios.js`, `videocast.js`, `changelog.js`, `i18n.js`) — sem módulos e sem backend.

## Roadmap

- [x] Serviços equivalentes como trilha principal e system design como bônus
- [x] Mapa dos principais serviços das três nuvens: AWS ⇄ Azure ⇄ Google Cloud
- [x] Lições animadas de system design com equivalências AWS ⇄ Azure ⇄ Google Cloud
- [x] Estrutura de curso: Aprender, Prática, Plantas e Resumos
- [x] Seletor de idioma inglês / português (Brasil) / espanhol
- [x] Treze plantas: dez de sistema e três com IA (assistente com RAG, atendimento com agente e documentos inteligentes), além de pastas de serviços de IA, open source e observabilidade
- [x] Google Cloud em todas as lições, plantas e no bônus

O que vem a seguir está em [Funcionalidades futuras](#funcionalidades-futuras) abaixo.

## Funcionalidades futuras

Direções planejadas, mais ou menos na ordem em que agregam valor. São itens de roadmap, sem data prometida:

- **Assistente de perguntas e respostas** — um tutor dentro do site que responde a partir do próprio conteúdo do curso e cita a lição de onde veio cada resposta.
- **Progresso salvo + flashcards de repetição espaçada** — progresso que persiste entre sessões, com flashcards que trazem as equivalências de volta bem antes de você esquecer.
- **Simulador de entrevista adaptativo com voz** — modo entrevista que ajusta a dificuldade conforme suas respostas e pode ser treinado falando, como numa conversa real de system design.
- **Comparador de custos entre nuvens** — a mesma arquitetura precificada na AWS, na Azure e no Google Cloud, lado a lado.
- **Exportação de diagramas de arquitetura** — exportar plantas e resultados do tradutor como Mermaid ou PNG para reusar em documentos e entrevistas.
- **Domínio próprio** — um domínio dedicado para o projeto.
- **Canal no YouTube** — episódios do Rosetta Cast publicados em vídeo, temporada a temporada.
- **Sugestões da comunidade com votação** — temas sugeridos pelos leitores, votados para decidir o que entra a seguir.
