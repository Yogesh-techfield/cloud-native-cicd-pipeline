# Architecture

This project demonstrates a standard DevOps delivery workflow:

1. A developer pushes code to GitHub.
2. Jenkins detects the change and runs the `Jenkinsfile`.
3. Jenkins installs dependencies and runs tests.
4. Docker builds a container image for the application.
5. Kubernetes applies the deployment and service manifests.
6. The application becomes available through a Kubernetes service.

## Components

| Component | Purpose |
| --- | --- |
| GitHub | Stores source code and pipeline definitions. |
| Jenkins | Automates build, test, and deployment stages. |
| Docker | Packages the app and dependencies into a portable image. |
| Kubernetes | Runs, scales, restarts, and exposes the containerized app. |
| Minikube | Provides a local Kubernetes cluster for demonstration. |

## Deployment Behavior

The Kubernetes Deployment keeps three replicas running by default. Readiness and liveness probes call `/health`, which allows Kubernetes to restart unhealthy pods and route traffic only to ready pods.

