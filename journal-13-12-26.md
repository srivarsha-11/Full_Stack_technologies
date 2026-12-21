                MongoDB, Express, React, Node.js and Angular
Node.js lets us run JavaScript outside the browser. Earlier JavaScript worked only inside Chrome or Firefox, but with Node we can use it to make servers also. It also comes with npm (Node Package Manager), which is used to install packages like Express or React.

1. Go to nodejs.org and download the LTS version (LTS is the stable one).
2. Run the installer and keep clicking Next.
3. Open the terminal and check if it is installed:

node -v
npm -v

If both show a version number, then it is installed properly.

 Express is a framework of Node.js. Without Express, creating a server takes a lot of code. With Express we can make routes easily, for example a route for `/` which sends "Hello".

 Express is not downloaded like software, we install it inside the project using npm.


mkdir myserver
cd myserver
npm init -y
npm install express

Then we create a file `index.js`, write the route code and run it with `node index.js`.

MongoDB is a NoSQL database. It does not use tables and rows like MySQL. It stores data as documents which look like JSON, and many documents together make a collection. So it is easy to use with JavaScript.

1. Go to the MongoDB website and download MongoDB Community Server.
2. Install it. The installer gives an option to install MongoDB Compass (the GUI to see our data), so I selected that.
3. If we do not want to install it on the laptop, we can use MongoDB Atlas, which is the free cloud version.
4. To connect it with Node we install a package called mongoose:


npm install mongoose

MongoDB runs on port 27017 by default.

`Commit: added express and mongodb notes`

 React is a JavaScript library made by Meta for building the user interface. The page is divided into components (like Navbar, Card, Footer) and we can reuse them. React is a library, not a full framework, so for things like routing we need extra packages.

 React does not need a separate installer. We create the project using Vite (Node.js must be installed first).

npm create vite@latest my-react-app -- --template react
cd my-react-app
npm install
npm run dev


After this it shows a localhost link (usually port 5173) and the React page opens in the browser.

`Commit: added react notes and setup`

 Angular is a frontend framework made by Google. It uses TypeScript, which is JavaScript with types. Angular is a full framework, so routing, forms and many other things come built in, but because of this it is bigger and takes more time to learn than React.

 First we install the Angular CLI globally, then create the project.

npm install -g @angular/cli
ng new my-angular-app
cd my-angular-app
ng serve


The app opens on `localhost:4200`.

React vs Angular (what I understood):

| | React | Angular |
|---|---|---|
| Type | Library | Framework |
| Made by | Meta | Google |
| Language | JavaScript (JSX) | TypeScript |
| Learning | Easier to start | Takes more time |

Stacks: MongoDB + Express + React + Node = MERN stack. If we use Angular instead of React, it becomes the MEAN stack.

Summary:Node is the base, Express makes the server, MongoDB stores the data, and React or Angular makes the screen. I understood the basics today, but I still need practice to connect all of them in one project.
