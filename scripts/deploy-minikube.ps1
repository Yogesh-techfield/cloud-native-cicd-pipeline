param(
  [string]$ImageTag = "demo-v1"
)

$ErrorActionPreference = "Stop"

$imageName = "cloud-native-cicd-app:$ImageTag"
$namespace = "devops-demo"

Write-Host "Starting Minikube if needed..."
minikube start

Write-Host "Building Docker image $imageName..."
docker build -t $imageName .

Write-Host "Loading image into Minikube..."
minikube image load $imageName

Write-Host "Applying Kubernetes manifests..."
kubectl apply -f k8s/namespace.yaml
kubectl apply -f k8s/deployment.yaml
kubectl apply -f k8s/service.yaml

Write-Host "Updating deployment image..."
kubectl set image deployment/cloud-native-cicd-app app=$imageName -n $namespace
kubectl rollout status deployment/cloud-native-cicd-app -n $namespace

Write-Host "Current pods:"
kubectl get pods -n $namespace

Write-Host "Opening service URL..."
minikube service cloud-native-cicd-service -n $namespace

