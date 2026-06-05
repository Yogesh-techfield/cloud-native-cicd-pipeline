const express = require('express');
const path = require('path');
const packageInfo = require('../package.json');

const app = express();
const startedAt = new Date();

app.disable('x-powered-by');
app.use(express.static(path.join(__dirname, '..', 'public')));

function getBuildInfo() {
  return {
    status: 'ok',
    service: 'cloud-native-cicd-app',
    version: process.env.APP_VERSION || packageInfo.version,
    commit: process.env.COMMIT_SHA || 'local',
    environment: process.env.NODE_ENV || 'development',
    startedAt: startedAt.toISOString(),
    uptimeSeconds: Math.round(process.uptime())
  };
}

function renderHome() {
  const info = getBuildInfo();
  const stages = [
    {
      title: 'GitHub Push',
      detail: 'A code change is pushed to the repository and becomes the pipeline trigger.'
    },
    {
      title: 'Jenkins Build',
      detail: 'Jenkins installs dependencies, runs tests, and prepares the release build.'
    },
    {
      title: 'Docker Image',
      detail: 'Docker packages the app and dependencies into one portable image.'
    },
    {
      title: 'Kubernetes Deploy',
      detail: 'Kubernetes rolls out replicas, checks health, exposes traffic, and replaces failed pods.'
    }
  ];

  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Cloud-Native CI/CD Pipeline</title>
    <link rel="stylesheet" href="/styles.css">
  </head>
  <body>
    <main class="page">
      <header class="topbar">
        <div class="brand">
          <div class="brand-mark" aria-hidden="true">CI</div>
          <div>
            <h1>Cloud-Native CI/CD Pipeline</h1>
            <p class="subtitle">Docker, Jenkins, Kubernetes, and Node.js deployment demo</p>
          </div>
        </div>
        <div class="status-pill"><span class="status-dot"></span>${info.status.toUpperCase()}</div>
      </header>

      <section class="panel hero">
        <div class="hero-copy">
          <h2>Automated deployment from source code to running pods.</h2>
          <p>This app is intentionally simple so the CI/CD workflow is easy to evaluate: update the code, trigger Jenkins, build a Docker image, and let Kubernetes roll out the new version.</p>
        </div>
        <img class="pipeline-art" src="/pipeline.svg" alt="CI/CD pipeline from GitHub to Jenkins, Docker, and Kubernetes">
      </section>

      <section class="metrics" aria-label="Runtime details">
        <div class="panel metric">
          <div class="metric-label">Version</div>
          <div class="metric-value">${info.version}</div>
        </div>
        <div class="panel metric">
          <div class="metric-label">Commit</div>
          <div class="metric-value">${info.commit}</div>
        </div>
        <div class="panel metric">
          <div class="metric-label">Environment</div>
          <div class="metric-value">${info.environment}</div>
        </div>
        <div class="panel metric">
          <div class="metric-label">Uptime</div>
          <div class="metric-value">${info.uptimeSeconds}s</div>
        </div>
      </section>

      <section class="stages" aria-label="Pipeline stages">
        ${stages.map((stage, index) => `
        <article class="panel stage">
          <div class="stage-number">${index + 1}</div>
          <h3>${stage.title}</h3>
          <p>${stage.detail}</p>
        </article>`).join('')}
      </section>

      <section class="panel commands">
        <h2>Demo Checks</h2>
        <pre><code>kubectl get pods -n devops-demo
kubectl scale deployment/cloud-native-cicd-app --replicas=5 -n devops-demo
kubectl delete pod -l app=cloud-native-cicd-app -n devops-demo</code></pre>
      </section>
    </main>
  </body>
</html>`;
}

app.get('/', (req, res) => {
  res.type('html').send(renderHome());
});

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.get('/api/status', (req, res) => {
  res.json(getBuildInfo());
});

module.exports = { app, getBuildInfo };

