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

** 5.Install Jest and Supertest  packages for Execute Test cases**
   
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

   
