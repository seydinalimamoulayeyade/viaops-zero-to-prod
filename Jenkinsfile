pipeline {
  agent any

  environment {
    IMAGE = 'viaops-zero-to-prod'
  }

  stages {
    stage('Install & Test') {
      steps {
        sh 'npm ci'
        sh 'npm test'
      }
    }

    stage('Build image') {
      steps {
        sh 'docker build -t $IMAGE:$GIT_COMMIT .'
      }
    }

    stage('Scan (Trivy)') {
      steps {
        sh 'trivy image --severity HIGH,CRITICAL --exit-code 1 $IMAGE:$GIT_COMMIT'
      }
    }

    stage('Quality Gate (SonarQube)') {
      steps {
        withSonarQubeEnv('SonarQube') {
          sh 'sonar-scanner'
        }
        timeout(time: 5, unit: 'MINUTES') {
          waitForQualityGate abortPipeline: true
        }
      }
    }
  }

  post {
    failure { echo 'Pipeline en echec — verifier tests / scan / quality gate.' }
    success { echo 'Pipeline vert — image prete a etre deployee via ArgoCD.' }
  }
}
