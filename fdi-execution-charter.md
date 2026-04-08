# FDI Execution Charter
## Federated Data Infrastructure — Executive Program Overview

---

# The Core Problem We're Solving

Today, data infrastructure is delivered through **tickets, manual processes, and tribal knowledge**

- No standard provisioning path across domains
- Ownership is unclear — databases, events, governance
- Compliance and cost visibility are reactive, not real-time
- Developer experience is inconsistent and slow

**FDI changes this by making infrastructure a product, not a project**

---

# FDI Execution Model

## FDI is delivered through platform control planes — not programs or tickets

| Layer | System | Function |
|---|---|---|
| **Control Plane** | Katana | Orchestrates provisioning and lifecycle |
| **Data Plane** | Databases / Streaming / Lakehouse | Storage and compute primitives |
| **System of Record** | CloudInventory | Ownership, cost, compliance tracking |
| **Governance Layer** | Policy-as-Code | Enforced at provisioning and runtime |
| **Developer Interface** | Portal + API | Self-service entry point for all teams |

> Platform control planes replace manual coordination. Standards are enforced at the system boundary, not in review meetings.

---

# How FDI Works — End-to-End Flow

## From developer intent to governed, observable infrastructure

```
Developer
  ↓
Developer Portal / API
  ↓
Katana (Control Plane)
  ↓
IaC Provisioning (Terraform)
  ↓
CloudInventory (Ownership + Governance)
  ↓
DBCM / CI-CD (Schema + Change Management)
  ↓
Observability + AI Insights
```

**Every step is automated, auditable, and policy-enforced**

No tickets. No manual approvals. No orphaned resources.

---

# Operating Model & Ownership

## Who owns what — and how decisions get made

| Team | Role | Owns |
|---|---|---|
| **PDI / DBCoE** | Platform Engineering | Control planes, standards, primitives |
| **Domain Teams** | Service Adoption | Business logic, service-level data contracts |
| **DADB** | Governance Authority | Standards, decision rights, primitives roadmap |
| **DX / Enablement** | Developer Interface | Portal, onboarding experience, documentation |
| **Architecture** | Guardrails | Patterns, non-functional requirements — not blockers |

### Decision Model
- **Platform decisions** → PDI / DBCoE owns
- **Standard-setting** → DADB with Architecture alignment
- **Domain adoption pace** → Domain team owns with DBCoE support
- **Escalation path** → FDI Steering (cross-TSI) → Architecture Council

---

# Execution Principles

## The operating beliefs that make FDI different

### API-First, Not Ticket-Driven
All provisioning, modification, and decommission through versioned APIs. No human-in-the-loop for standard operations.

### Platform as Product, Not Project
FDI teams have roadmaps, SLOs, and users — not just deliverables and deadlines.

### Policy Enforced at the Control Plane
Governance is structural, not advisory. Non-compliant configurations cannot be provisioned.

### Self-Service with Guardrails
Developers move fast within defined patterns. The platform widens lanes, not adds gates.

### Measurable via Automation
Adoption, coverage, and compliance are measured by the platform, not reported manually.

---

# Milestone Execution Map

## What's being built, when, and by whom

| Milestone | Owner | Delivery Mechanism | Target |
|---|---|---|---|
| Self-Service Onboarding Operational | PDI / DX | Katana API + Portal | Q2 2025 |
| CloudInventory Coverage >80% | PDI | Automated discovery + tagging | Q3 2025 |
| Policy-as-Code Enforcement Live | DADB + DBCoE | OPA / control plane hooks | Q3 2025 |
| Schema change workflow via DBCM | DBCoE | CI/CD integration | Q2 2025 |
| Observability baseline for all FDI assets | PDI | Platform telemetry layer | Q4 2025 |
| Domain team onboarding (3 pilots) | Domain + DBCoE | Guided self-service | Q2 2025 |

---

# Dependency Contracts

## Misalignment resolved through explicit interface ownership

| Dependency | Interface Owner | Consumer | Contract |
|---|---|---|---|
| DX Portal ↔ Katana | DX owns UI, PDI owns API | All domain developers | Published API spec + SLA |
| Architecture ↔ DBCoE | Architecture owns patterns | DBCoE implements | Quarterly pattern review |
| DADB ↔ Domain Teams | DADB owns standards | Domain teams adopt | Governance SLA + exceptions process |
| CloudInventory ↔ Provisioning | PDI owns both | Compliance, Finance | Auto-tagging at provisioning time |

> Dependencies are not blockers — they are defined contracts with named owners and escalation paths.

---

# KPIs — What Success Looks Like

## Measured by the platform, not reported manually

| KPI | Baseline | Target | Measured By |
|---|---|---|---|
| Time to provision new database | 5–10 days | < 4 hours | Katana telemetry |
| Self-service provisioning rate | ~10% | > 80% | Portal analytics |
| CloudInventory asset coverage | ~40% | > 95% | CloudInventory API |
| Policy compliance at provisioning | Manual check | 100% automated | Control plane audit log |
| Developer satisfaction (NPS) | Unknown | > 40 | Quarterly survey |
| Orphaned resource rate | Unknown | < 5% | CloudInventory + cost anomaly |

---

# Today vs Tomorrow

## The developer experience transformation

### Today
- Open ticket → wait 5–10 days
- Manual provisioning → inconsistent config
- No visibility into ownership or cost
- Governance is a post-hoc audit
- Schema changes are ad-hoc and risky

### Tomorrow
- Open portal → provision in < 4 hours
- API-driven → consistent, policy-compliant config
- CloudInventory shows ownership + cost in real time
- Governance enforced at provisioning
- Schema changes through DBCM with automated rollback

---

# Summary — Why This Works

## FDI succeeds because it's built on execution primitives, not intentions

1. **Control planes replace coordination** — Katana orchestrates, humans govern
2. **Ownership is explicit** — DADB, PDI, domains each have defined authority
3. **Policy is structural** — compliance can't be bypassed at provisioning
4. **Developer experience is first-class** — DX owns the portal as a product
5. **Progress is measurable** — automation generates the metrics, not teams

> FDI is not a program. It is a platform with product teams, API contracts, and measurable outcomes.
