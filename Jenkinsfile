pipeline {
    agent any
    environment { NETWORK = 'demo-net' }
    stages {
        stage('Checkout') {
            steps { checkout scm }
        }
        stage('Build Images') {
            steps {
                sh '''
                    docker build -t demo-python:latest ./python-app
                    docker build -t demo-node:latest   ./node-app
                    docker build -t demo-nginx:latest  ./nginx
                '''
            }
        }
        stage('Clean Old Containers') {
            steps {
                sh '''
                    docker rm -f python-container node-container nginx-container || true
                    docker network create $NETWORK || true
                '''
            }
        }
        stage('Run Containers') {
            steps {
                sh '''
                    docker run -d --name python-container --network $NETWORK -p 5000:5000 demo-python:latest
                    docker run -d --name node-container   --network $NETWORK -p 3000:3000 demo-node:latest
                    docker run -d --name nginx-container  --network $NETWORK -p 8090:80   demo-nginx:latest
                '''
            }
        }
        stage('Verify') {
            steps {
                sh '''
                    sleep 5
                    docker ps --filter "name=-container"
                    docker run --rm --network $NETWORK curlimages/curl -s http://python-container:5000
                    echo
                    docker run --rm --network $NETWORK curlimages/curl -s http://node-container:3000
                '''
            }
        }
    }
}
