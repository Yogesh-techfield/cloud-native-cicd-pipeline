pipeline {
  agent any

  environment {
    IMAGE_NAME = 'cloud-native-cicd-app'
    KUBE_NAMESPACE = 'devops-demo'
  }

  stages {
    stage('Checkout') {
      steps {
        checkout scm
      }
    }

    stage('Install Dependencies') {
      steps {
        sh 'npm install'
      }
    }

    stage('Run Tests') {
      steps {
        sh 'npm test'
      }
    }

    stage('Build Docker Image') {
      steps {
        sh '''
          docker build \
            --build-arg APP_VERSION=${BUILD_NUMBER} \
            -t ${IMAGE_NAME}:${BUILD_NUMBER} \
            -t ${IMAGE_NAME}:latest .
        '''
      }
    }

    stage('Deploy to Kubernetes') {
      steps {
        sh '''
          kubectl apply -f k8s/namespace.yaml
          kubectl apply -f k8s/deployment.yaml
          kubectl apply -f k8s/service.yaml
          kubectl set image deployment/cloud-native-cicd-app app=${IMAGE_NAME}:${BUILD_NUMBER} -n ${KUBE_NAMESPACE}
          kubectl rollout status deployment/cloud-native-cicd-app -n ${KUBE_NAMESPACE}
        '''
      }
    }
  }

  post {
    always {
      sh 'kubectl get pods -n ${KUBE_NAMESPACE} || true'
      sh 'kubectl get svc -n ${KUBE_NAMESPACE} || true'
    }
  }
}

