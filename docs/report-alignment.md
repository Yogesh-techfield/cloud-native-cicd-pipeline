# Report Alignment

This implementation follows the uploaded project report topic: "Automated CI/CD Pipeline for a Cloud-Native Web Application Using Docker, Jenkins, and Kubernetes."

| Report Objective | Project Implementation |
| --- | --- |
| Develop a simple versioned web application | Node.js app exposes a dashboard, `/health`, and `/api/status`. |
| Containerize the app | `Dockerfile` builds a production image. |
| Configure continuous integration | `Jenkinsfile` installs dependencies and runs tests. |
| Deploy with Kubernetes | `k8s/deployment.yaml` and `k8s/service.yaml` deploy and expose the app. |
| Automate deployment | Jenkins deploy stage applies manifests and updates the running image. |
| Demonstrate scaling | Deployment starts with three replicas; README includes scale command. |
| Demonstrate self-healing | Readiness/liveness probes and delete-pod demo show automatic replacement. |
| Document the workflow | README and architecture docs explain every stage. |

