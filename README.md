# Cloud-Native CI/CD Pipeline

Automated CI/CD pipeline demo for a cloud-native web application using Node.js, Docker, Jenkins, and Kubernetes. The project matches the uploaded DevOps report topic: code is pushed to GitHub, Jenkins builds and tests the application, Docker packages it, and Kubernetes deploys it with replicas, health checks, scaling, and self-healing.

## Features

- Versioned Node.js web application with `/`, `/health`, and `/api/status` endpoints.
- Dockerfile for portable container builds.
- Jenkinsfile for pipeline-as-code: checkout, install, test, build, and deploy.
- Kubernetes manifests for namespace, deployment, service, and optional autoscaling.
- Minikube helper script for a local demonstration.
- Clear demo commands for scaling and self-healing.

## Architecture

```text
GitHub push -> Jenkins pipeline -> npm test -> Docker build -> Kubernetes deployment -> NodePort service
```

The application page also shows the pipeline stages, running version, commit id, and health status so the evaluator can see visible deployment changes after every update.

## Project Structure

```text
.
├── src/
│   ├── index.js
│   └── server.js
├── public/
│   ├── pipeline.svg
│   └── styles.css
├── test/
│   └── app.test.js
├── k8s/
│   ├── namespace.yaml
│   ├── deployment.yaml
│   ├── service.yaml
│   └── hpa.yaml
├── scripts/
│   └── deploy-minikube.ps1
├── Dockerfile
├── Jenkinsfile
├── docker-compose.yml
└── package.json
```

## Run Locally

```bash
npm install
npm test
npm start
```

Open `http://localhost:8080`.

## Run with Docker

```bash
docker build -t cloud-native-cicd-app:latest .
docker run --rm -p 8080:8080 -e APP_VERSION=local-demo cloud-native-cicd-app:latest
```

## Run with Docker Compose

```bash
docker compose up --build
```

## Deploy to Minikube

From PowerShell:

```powershell
.\scripts\deploy-minikube.ps1 -ImageTag demo-v1
```

Manual commands:

```bash
minikube start
docker build -t cloud-native-cicd-app:demo-v1 .
minikube image load cloud-native-cicd-app:demo-v1
kubectl apply -f k8s/namespace.yaml
kubectl apply -f k8s/deployment.yaml
kubectl apply -f k8s/service.yaml
kubectl set image deployment/cloud-native-cicd-app app=cloud-native-cicd-app:demo-v1 -n devops-demo
kubectl rollout status deployment/cloud-native-cicd-app -n devops-demo
minikube service cloud-native-cicd-service -n devops-demo
```

## Demonstrate Scaling

```bash
kubectl scale deployment/cloud-native-cicd-app --replicas=5 -n devops-demo
kubectl get pods -n devops-demo
```

## Demonstrate Self-Healing

```bash
kubectl delete pod -l app=cloud-native-cicd-app -n devops-demo
kubectl get pods -n devops-demo -w
```

Kubernetes automatically creates replacement pods to maintain the desired replica count.

## Jenkins Notes

1. Create a Jenkins pipeline project.
2. Point it to this GitHub repository.
3. Ensure Jenkins has access to Docker and `kubectl`.
4. For Minikube demos, build/load the image into Minikube or use a Docker registry.
5. Push a code change, such as updating `APP_VERSION`, and watch Jenkins rebuild and redeploy.

