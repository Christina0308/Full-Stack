# WEEK 4 – INSTALLATION OF TOOLS USED IN FULL STACK WEB DEVELOPMENT

## 1. AIM
To install and configure the essential tools and technologies required for Full Stack Web Development, including Node.js, MongoDB, Express.js, Angular and React.js, and verify their successful installation.

## 2. TOOLS AND TECHNOLOGIES USED

| S.No | Tool / Technology | Purpose |
|---|---|---|
| 1 | Node.js | JavaScript runtime environment |
| 2 | MongoDB | NoSQL database management system |
| 3 | Express.js | Backend web application framework |
| 4 | Angular | Frontend web development framework |
| 5 | React.js | Frontend JavaScript library |
| 6 | Visual Studio Code | Code editor |
| 7 | Google Chrome | Testing and running web applications |
| 8 | Command Prompt / VS Code Terminal | Executing installation commands |

---

# 3. INSTALLATION PROCEDURES

## EXPERIMENT 1: INSTALLATION OF NODE.JS

### Aim
To download and install Node.js for executing JavaScript outside the browser and managing packages using npm.

### Introduction
Node.js is an open-source JavaScript runtime environment that allows developers to execute JavaScript on the server side. It is commonly used for developing backend applications.

### Tools Used
- Node.js
- npm (Node Package Manager)
- Web Browser
- Command Prompt / VS Code Terminal

### Official Website
https://nodejs.org/

### Installation Steps
1. Open Google Chrome or any web browser.
2. Visit the official Node.js website.
3. Select the LTS (Long-Term Support) version.
4. Download the Windows installer.
5. Open the downloaded `.msi` file.
6. Accept the licence agreement.
7. Select the installation location.
8. Keep the default installation components selected.
9. Click the Install button.
10. Wait until the installation is completed.
11. Click Finish to close the installer.

### Verification
Open the terminal and execute the following commands:

```bash
node -v
```

This command displays the installed Node.js version.

```bash
npm -v
```

This command displays the installed npm version.

### Observation
Node.js and npm were successfully installed and their versions were verified using the terminal.

### Comments
Node.js provides the runtime environment for backend JavaScript development, while npm helps install and manage the required packages.

---

## EXPERIMENT 2: INSTALLATION OF MONGODB

### Aim
To install MongoDB Community Server for storing and managing application data using a NoSQL database.

### Introduction
MongoDB is an open-source NoSQL database that stores data in flexible, JSON-like documents. It is widely used in modern full-stack web applications.

### Tools Used
- MongoDB Community Server
- MongoDB Compass
- Web Browser
- Windows Services

### Official Website
https://www.mongodb.com/try/download/community

### Installation Steps
1. Open the official MongoDB website.
2. Navigate to the MongoDB Community Server download page.
3. Select Windows as the operating system.
4. Select the MSI package.
5. Download the installer.
6. Open the downloaded MSI file.
7. Accept the licence agreement.
8. Select the Complete installation option.
9. Choose the option to install MongoDB as a Windows Service.
10. Keep the default service settings.
11. Complete the installation process.
12. Open MongoDB Compass if it was installed.
13. Connect to the local MongoDB server using:

```text
mongodb://localhost:27017
```

### Verification
Open the Windows Services application and check whether the MongoDB Server service is running. Alternatively, open the terminal and execute:

```bash
mongosh
```

This opens the MongoDB Shell if it is installed and available in the system PATH.

### Observation
MongoDB was successfully installed and the local database server was verified.

### Comments
MongoDB is used to store application information such as user details, product information and other records. MongoDB Compass provides a graphical interface for managing databases.

---

## EXPERIMENT 3: INSTALLATION OF EXPRESS.JS

### Aim
To install Express.js using npm and configure it for backend web application development.

### Introduction
Express.js is a lightweight web application framework built on Node.js. It simplifies the development of backend applications and REST APIs.

### Tools Used
- Node.js
- npm
- Visual Studio Code
- Command Prompt / VS Code Terminal

### Official Website
https://expressjs.com/

### Installation Steps

**Step 1: Create a project folder**
Create a new folder named `express-project`.

**Step 2: Open the project folder**
Open the folder in Visual Studio Code.

**Step 3: Open the terminal**
Select Terminal → New Terminal.

**Step 4: Initialize the Node.js project**
Execute:

```bash
npm init -y
```

This command creates a `package.json` file containing the project information.

**Step 5: Install Express.js**
Execute:

```bash
npm install express
```

This command downloads and installs Express.js into the project.

**Step 6: Create a JavaScript file**
Create a file named `server.js`. Add the following code:

```javascript
const express = require('express');
const app = express();

app.get('/', (req, res) => {
  res.send('Welcome to Express.js!');
});

app.listen(3000, () => {
  console.log('Server running on port 3000');
});
```

**Step 7: Run the application**
Execute:

```bash
node server.js
```

**Step 8: Test the application**
Open Google Chrome and enter:

```text
http://localhost:3000
```

The browser displays:

```text
Welcome to Express.js!
```

### Verification
Execute:

```bash
npm list express
```

This command displays the installed Express.js package and its version.

### Observation
Express.js was successfully installed and a basic backend server was created and executed.

### Comments
Express.js simplifies backend development by providing routing, request handling and middleware support. It works together with Node.js to build server-side applications.

---

## EXPERIMENT 4: INSTALLATION OF ANGULAR

### Aim
To install Angular CLI and create an Angular application for frontend web development.

### Introduction
Angular is an open-source frontend web development framework maintained by Google. It is used to develop dynamic and structured web applications.

### Tools Used
- Node.js
- npm
- Angular CLI
- Visual Studio Code
- Google Chrome

### Official Website
https://angular.dev/

### Installation Steps

**Step 1: Open Visual Studio Code**
Launch Visual Studio Code and open the terminal.

**Step 2: Verify Node.js and npm**
Execute:

```bash
node -v
npm -v
```

**Step 3: Install Angular CLI**
Execute:

```bash
npm install -g @angular/cli
```

This command installs Angular CLI globally on the

