# viaops-zero-to-prod 🚀

**Projet fil rouge de [ViaOps](https://seydinalimamoulayeyade.github.io/viaops)** — déployer une
application de bout en bout à travers un pipeline DevOps complet, du `git push` à la production observée.

Ce dépôt est le **compagnon concret** du parcours « De zéro à la prod » : chaque fichier ici
correspond à une étape du pipeline présenté dans ViaOps.

---

## 🔧 Stack

```
App        →  API Node.js / Express (backend d'une app MERN)
Container  →  Docker (build multi-stage)
CI         →  Jenkins (test → build)
Qualité    →  SonarQube (Quality Gate)
Sécurité   →  Trivy (scan image, fail sur HIGH/CRITICAL)
Infra      →  Terraform
Orchestr.  →  Kubernetes
GitOps     →  ArgoCD (prune + selfHeal)
Observ.    →  Prometheus / Grafana
```

## 🔁 Flux CI/CD

```
git push
   │
   ▼
Jenkins ── npm test ──▶ docker build ──▶ Trivy scan ──▶ push registry
   │                                                        │
   ▼                                                        ▼
update k8s/deployment.yaml (nouveau tag) ──▶ commit Git ──▶ ArgoCD sync ──▶ Kubernetes
                                                                                │
                                                                                ▼
                                                                     Prometheus / Grafana
```

## 📁 Structure

```
.
├── src/                      # API Express (+ route /health)
├── Dockerfile                # build multi-stage → image légère
├── Jenkinsfile               # pipeline CI : test → build
├── sonar-project.properties  # analyse qualité
├── .github/workflows/        # scan sécurité Trivy
├── k8s/                      # Deployment + Service (3 replicas)
├── argocd/                   # Application GitOps (prune + selfHeal)
└── monitoring/               # config Prometheus
```

## ⚡ Démarrage local

```bash
# Installer et lancer
npm ci
npm start
# → http://localhost:3000/health

# Tests
npm test

# Avec Docker
docker build -t viaops-zero-to-prod:local .
docker run -p 3000:3000 viaops-zero-to-prod:local
```

---

## 📄 License

MIT — Utilisez, modifiez, partagez librement.

## 👤 Auteur

**Virtual Voyager** · Dakar, Sénégal — MERN → Cloud & DevOps Engineer
