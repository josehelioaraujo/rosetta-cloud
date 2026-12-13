# Rosetta Cloud

> Learn system design by translating it between clouds.

**Rosetta Cloud** is an interactive, bilingual (English / Português) course that teaches system design concepts using equivalent services on **AWS** and **Microsoft Azure** — side by side, step by step, with animated diagrams.

The same idea has a different name in every cloud. A Kubernetes cluster is **EKS** on AWS and **AKS** on Azure. Object storage is **S3** in one and **Blob Storage** in the other. Rosetta Cloud shows the concept once, animates how it behaves, and maps it to the service you would actually use in each cloud.

Google Cloud is planned as the third column.

---

## Why this exists

Most system design material teaches concepts in the abstract: load balancing, caching, queues, read replicas. Most cloud material teaches services in isolation: one provider, one console, one set of names.

Rosetta Cloud connects the two:

1. **Concept first** — what problem are we solving, and what happens as traffic grows?
2. **Animated diagram** — requests travel through the system, pods fail and recover, caches hit and miss, metrics change at every step.
3. **Both clouds, always** — every block in every diagram is labeled with its AWS and Azure equivalents, so the translation becomes automatic.

## What is inside

### Learn

A course organized in five modules, with a folder sidebar, lesson progress, and animated step-by-step lessons:

| Module | Topics |
| --- | --- |
| **01. Fundamentals** | How a request travels, latency and throughput, back-of-the-envelope math |
| **02. Scale** | Load balancing, caching, CDN, horizontal scaling |
| **03. Storage** | Object storage, relational databases, read replicas, NoSQL |
| **04. Communication** | Queues, events, streaming, APIs |
| **05. Reliability** | Self-healing, failover, redundancy, observability |

Highlights:

- **System design lessons** — animated diagrams with live metrics (request rate, latency, CPU, cache hit ratio) that change at every step.
- **Equivalent services lessons** — EKS ⇄ AKS, EC2 ⇄ Azure VM, S3 ⇄ Blob Storage, Lambda ⇄ Azure Functions, RDS ⇄ Azure SQL, VPC ⇄ VNet.
- **EKS ⇄ AKS animation** — the same store running in both clusters across five scenes: normal traffic, a pod failure, automatic recovery, a traffic spike, and scaling from 2 to 5 replicas, with the Kubernetes YAML that drives it.

### Practice

- A 10-question quiz on cloud service equivalents, with explanations.
- Architecture challenges: given a scenario, pick the right building blocks in each cloud.

### Blueprints

Ready-made architectures, block by block, in both clouds:

- E-commerce
- Real-time chat
- Video streaming

### Reference

- A searchable map of equivalent services.
- A complete equivalence table (27 services) that can be filtered, copied as Markdown, and printed.
- An `aws` / `az` CLI cheat sheet with copy buttons.

## Service equivalents at a glance

| Category | AWS | Azure | Google Cloud |
| --- | --- | --- | --- |
| Virtual machines | EC2 | Azure Virtual Machines | _coming soon_ |
| Kubernetes | EKS | AKS | _coming soon_ |
| Containers | ECS / Fargate | Azure Container Apps / ACI | _coming soon_ |
| Container registry | ECR | ACR | _coming soon_ |
| Serverless functions | Lambda | Azure Functions | _coming soon_ |
| Object storage | S3 | Blob Storage | _coming soon_ |
| Relational database | RDS | Azure SQL Database | _coming soon_ |
| NoSQL | DynamoDB | Cosmos DB | _coming soon_ |
| Cache | ElastiCache | Azure Cache for Redis | _coming soon_ |
| Virtual network | VPC | VNet | _coming soon_ |
| Load balancing | ELB / ALB | Azure Load Balancer | _coming soon_ |
| DNS | Route 53 | Azure DNS | _coming soon_ |
| CDN | CloudFront | Azure Front Door | _coming soon_ |
| Identity | IAM | Microsoft Entra ID + RBAC | _coming soon_ |
| Secrets | Secrets Manager / KMS | Key Vault | _coming soon_ |
| Monitoring | CloudWatch | Azure Monitor | _coming soon_ |
| Queues | SQS | Service Bus / Queue Storage | _coming soon_ |
| Events | EventBridge | Event Grid | _coming soon_ |
| Streaming | Kinesis | Event Hubs | _coming soon_ |
| Data warehouse | Redshift | Synapse Analytics | _coming soon_ |
| Machine learning | SageMaker | Azure Machine Learning | _coming soon_ |
| Infrastructure as code | CloudFormation | Bicep / ARM | _coming soon_ |
| Dedicated connection | Direct Connect | ExpressRoute | _coming soon_ |

Equivalences are approximate: the concept is the same, but each cloud has its own limits, pricing, and operational model. The lessons call out the differences that matter in practice.

## Languages

The full interface and course content are available in **English** and **Português (Brasil)**, switchable at any time from the sidebar.

## Tech stack

- **HTML, CSS, and vanilla JavaScript** — no framework, no build step.
- A single self-contained `index.html`, so the site is fast, portable, and easy to host anywhere.
- Animated diagrams built with CSS/SVG-style blocks and request packets, respecting `prefers-reduced-motion`.
- Responsive layout: fixed course sidebar on desktop, drawer navigation on mobile.

## Run it locally

Clone the repository and open `index.html`, or serve it with any static server:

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
└── README.md    # this file
```

## Roadmap

- [x] Animated system design lessons with AWS ⇄ Azure equivalents
- [x] Equivalent services lessons (EKS ⇄ AKS, EC2 ⇄ VM, S3 ⇄ Blob, Lambda ⇄ Functions, RDS ⇄ Azure SQL, VPC ⇄ VNet)
- [x] EKS ⇄ AKS failure-and-scaling animation
- [x] Course structure: Learn, Practice, Blueprints, Reference
- [x] English / Português (Brasil) language switcher
- [ ] Google Cloud as the third column in every lesson, blueprint, and table
- [ ] More blueprints: URL shortener, ride-sharing, social feed
- [ ] More system design lessons: sharding, consistent hashing, rate limiting, unique IDs at scale
- [ ] Saved progress across sessions

## Contributing

Corrections, new lessons, and better equivalences are welcome. If you spot a service mapping that is misleading in practice, open an issue describing the scenario — the goal is accuracy for people who will run these systems in production.

## Author

**Hélio Andrade** — Sr. Software Engineer working with .NET Core, C#, microservices, and Azure/AKS.

- GitHub: [@josehelioaraujo](https://github.com/josehelioaraujo)

## License

Released under the [MIT License](LICENSE). Copyright © 2026 Hélio Andrade.

## Inspiration

The step-by-step animated lesson format was inspired by interactive courses such as [Designed to Scale](https://designed-to-scale.vercel.app/) and [Well Structured Queries](https://wellstructuredqueries.fyi/). Rosetta Cloud applies that format to a different question: how does the same system look in each cloud?

---

# Rosetta Cloud (Português)

> Aprenda system design traduzindo entre nuvens.

O **Rosetta Cloud** é um curso interativo e bilíngue (inglês / português) que ensina conceitos de system design usando os serviços equivalentes da **AWS** e da **Microsoft Azure** — lado a lado, passo a passo, com diagramas animados.

A mesma ideia tem um nome diferente em cada nuvem. Um cluster Kubernetes é **EKS** na AWS e **AKS** na Azure. Armazenamento de objetos é **S3** em uma e **Blob Storage** na outra. O Rosetta Cloud mostra o conceito uma vez, anima o comportamento dele e mapeia para o serviço que você realmente usaria em cada nuvem.

O Google Cloud está planejado como a terceira coluna.

## O que tem dentro

- **Aprender** — curso em cinco módulos (Fundamentos, Escala, Armazenamento, Comunicação e Confiabilidade), com pastas na barra lateral, progresso e lições animadas passo a passo.
- **Prática** — quiz com 10 perguntas e desafios de arquitetura.
- **Plantas** — arquiteturas prontas de e-commerce, chat em tempo real e streaming, bloco a bloco nas duas nuvens.
- **Resumos** — mapa pesquisável de serviços, tabela completa com 27 equivalências e cheat sheet dos comandos `aws` e `az`.

Destaques: lições de system design com métricas ao vivo, lições de serviços equivalentes (EKS ⇄ AKS, EC2 ⇄ Azure VM, S3 ⇄ Blob Storage, Lambda ⇄ Azure Functions, RDS ⇄ Azure SQL, VPC ⇄ VNet) e a animação do EKS ⇄ AKS mostrando falha de pod, recuperação automática e escala de 2 para 5 réplicas.

## Como rodar

```bash
git clone https://github.com/josehelioaraujo/rosetta-cloud.git
cd rosetta-cloud
python3 -m http.server 8000
```

Depois abra `http://localhost:8000`. Não há build: é um único `index.html` com HTML, CSS e JavaScript.

## Roadmap

- [x] Lições animadas de system design com equivalências AWS ⇄ Azure
- [x] Estrutura de curso: Aprender, Prática, Plantas e Resumos
- [x] Seletor de idioma inglês / português (Brasil)
- [ ] Google Cloud como terceira coluna
- [ ] Novas plantas e novas lições (sharding, rate limiting, IDs únicos em escala)
- [ ] Progresso salvo entre sessões
