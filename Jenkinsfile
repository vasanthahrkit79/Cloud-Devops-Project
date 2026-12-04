pipeline {
    agent any
    
    environment{
        DOCKE_IMAGE = 'vasanthakumara79/student-management-api'
    }

    stages {
        stage('Checkout') {
            steps {
                git branch: 'main', changelog: false, poll: false, url: 'https://github.com/vasanthahrkit79/Cloud-Devops-Project.git'
            }
        }
        stage('Maven test') {
            steps {
                sh ' mvn clean test'
            }
        }
        stage('Packages the application') {
            steps {
                sh 'mvn package -DskipTests'
            }
        }
        stage('build the docker image') {
            steps {
                sh 'docker build -t ${DOCKE_IMAGE}:${BUILD_NUMBER} .'
            }
        }
        
        stage('login to docker hub and push the image to registory') {
            steps {
                withCredentials([usernamePassword(credentialsId: 'Cred-id', passwordVariable: 'docker_password', usernameVariable: 'docker_username')]) {
                  sh '''
                      echo " login to docker registory"
                      echo ${docker_password} | docker login -u ${docker_username} --password-stdin 
                      
                      echo "Push the docker image to registory"
                      docker push ${DOCKE_IMAGE}:${BUILD_NUMBER}
                      
                      '''
                  
                 }
            }
        }
        stage('Deployed on the EC2 instance'){
            steps{
                sh '''
                docker stop spring-c
                docker rm spring-c
                docker pull ${DOCKE_IMAGE}:${BUILD_NUMBER}
                docker run -d --name spring-c -p 8081:8080 ${DOCKE_IMAGE}:${BUILD_NUMBER}
                '''
            }
        }
    }
    post{
        success{
            echo 'CI/CD Pipeline completed successfully.'
        }
        failure{
            echo 'CI/CD Pipeline failed. Check Jenkins console output.'
        }
    }
}
