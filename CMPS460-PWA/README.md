# CMPS460 PWA

This is a complete Progressive Web Application created from scratch for the CMPS460 Azure DevOps Deployment Assignment.

## Features
- Installable PWA
- Offline-ready via Service Worker
- Custom icons (192 × 192 and 512 × 512)
- Configured for Azure DevOps CI/CD
- Deploys to Azure Static Web Apps (Free Tier)

## Deployment Instructions
1. Push this repository to GitHub.
2. Create an Azure Static Web App named **cmps460-pwa**.
3. Create a DevOps pipeline using the provided YAML inside `.azure-pipelines/azure-static-web-apps.yml`.
4. Add your Azure deployment token inside DevOps Library → Variable Group → `deployment_token`.
5. Run the pipeline and retrieve your live URL from Azure.
