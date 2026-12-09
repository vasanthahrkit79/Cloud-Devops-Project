**Step to run the nodejs application run locally**

**1.Update Ubuntu packages**
  sudo apt update

**2. Install Node.js and npm**
Recommended: Install the Node.js LTS version using NodeSource.

   curl -fsSL https://deb.nodesource.com/setup_lts.x | sudo -E bash -

   sudo apt install -y nodejs

**3. Verify installation**
   node -v
   npm -v

**4.Initialize and Install Express:**
  npm install express 

5.Install Jest and Supertest  packages for Execute Test cases
   
     npm install --save-dev jest supertest --> install the Jest and supertest packages
     npx jest --version  --> verify installation 
     npm test --> it will execute the test cases


     EXPECTED OUTPUT
     
 PASS  tests/app.test.js
  Node.js Task Manager API
    ✓ Health check should return UP (42 ms)
    ✓ Should create a new task (22 ms)
    ✓ Should reject empty task title (5 ms)
    ✓ Should return all tasks (5 ms)

Test Suites: 1 passed, 1 total
Tests:       4 passed, 4 total
Snapshots:   0 total
Time:        0.603 s, estimated 1 s


**6. Run your application**
   node server.js or npm start
   
   output:Server running on port 5000

**7. Access application from your browser**
First, configure your EC2 Security Group inbound rule:
Type	Port	Source
Custom TCP	5000	Your IP address

Then open:
http://YOUR-EC2-PUBLIC-IP:5000


Expected output
Hello! Node.js is running on AWS EC2

**Steps to deploy application on another EC2 instance**

1. Generate SSH keys on the Jenkins server.

2. Add the Jenkins private key to Jenkins Credentials.

3. Add the corresponding public key to the `authorized_keys` file on the other EC2 instance. Make sure to set the permissions for the `.ssh` directory and `authorized_keys` file to `700` and `600`, respectively.

4. Test the connection from the Jenkins machine using the command: `ssh username@another-ec2-public-ip`.

5. Install the SSH Agent plugin in Jenkins.

6. Prepare the following steps and add them to the Jenkinsfile.

7. Add single quotes (" ") after the SSH login command to execute multiple commands on the remote EC2 instance.



      stage('Check Deployment EC2') {
   
           steps  {
   
               sshagent(credentials: ['Deployment-ID']) {
   
                 sh ''' 
                  IMAGE_REF="${DOCKERHUB_REPO_USERNAME}/${IMAGE_NAME}:${TAG}"
                  
                  echo "Deploying Docker image: $IMAGE_REF"
                  
                  ssh -o StrictHostKeyChecking=accept-new ubuntu@13.127.150.66 "
                  echo 'Pulling Docker image'
                  sudo docker pull $IMAGE_REF 
                  
                  echo 'Pulling Docker image'
                  sudo docker images 
                  
                   echo 'Removing old container'
                  sudo docker stop nodejs-c || true 
                  sudo docker rm -f nodejs-c || true 
                  
                  echo 'Starting new container'
                  
                  sudo docker run -d \
                  --name nodejs-c \
                  --restart unless-stopped \
                  -p 8000:5000 \
                   $IMAGE_REF "
                  '''
                }
           }
       }


**Steps to Deploy the application on kubernetes cluster using remote EC2**

 1. Generate SSH keys on the Jenkins server.

2. Add the Jenkins private key to Jenkins Credentials.

3. Add the corresponding public key to the `authorized_keys` file on the other EC2 instance. Make sure to set the permissions for the `.ssh` directory and `authorized_keys` file to `700` and `600`, respectively.

4. Test the connection from the Jenkins machine using the command: `ssh username@another-ec2-public-ip`.

5. Install the SSH Agent plugin in Jenkins.

6. Prepare the following steps and add them to the Jenkinsfile.

7. Add use double quotes (" ") after the SSH login command to execute multiple commands on the remote EC2 instance.


   
stage('Deploy Application to Remote EC2 Kubernetes')  {
            steps  {
                dir('nodejs-task-manager-cicd/kubernetes')  {

                    sshagent(credentials: ['Kube-cred'])  {

                        sh '''
                            echo "Copy Kubernetes manifests to remote EC2"

                            scp -o StrictHostKeyChecking=accept-new deployment.yaml service.yaml \
                                ubuntu@172.31.11.241:/home/ubuntu/

                            echo "Deploy application on MicroK8s"

                            ssh -o StrictHostKeyChecking=accept-new ubuntu@172.31.11.241 "
                                    set -e

                                    sudo microk8s kubectl apply -f deployment.yaml

                                    sudo microk8s kubectl set image deployment/nodejs-deploy '*=${DOCKER_IMAGE}'

                                    sudo microk8s kubectl apply -f service.yaml

                                    echo 'Checking rollout status'

                                    sudo microk8s kubectl rollout status deployment/nodejs-deploy --timeout=180s

                                    echo 'Checking deployments'

                                    sudo microk8s kubectl get deployments

                                    echo 'Checking pods'

                                    sudo microk8s kubectl get pods

                                    echo 'Checking services'

                                    sudo microk8s kubectl get svc
                                "
                        '''
                    }
                }
            }
        }


