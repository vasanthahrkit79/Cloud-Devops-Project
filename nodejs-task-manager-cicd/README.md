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


**5. Run your application**
   node server.js or npm start
   
   output:Server running on port 5000

**6. Access application from your browser**
First, configure your EC2 Security Group inbound rule:
Type	Port	Source
Custom TCP	5000	Your IP address

Then open:
http://YOUR-EC2-PUBLIC-IP:5000


Expected output
Hello! Node.js is running on AWS EC2

   
