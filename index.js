const http = require("http");
const fs = require("fs");

const server = http.createServer((req, res) => {
  let filePath = "";

  if (req.url === "/") {
    filePath = "index.html";
  } else if (req.url === "/about") {
    filePath = "about.html";
  } else if (req.url === "/contact-me") {
    filePath = "contact-me.html";
  } else {
    filePath = "404.html";
    res.statusCode = 404;
  }

  fs.readFile(filePath, (err, data) => {
    res.setHeader("Content-Type", "text/html");
    res.write(data);
    res.end();
  });
});

server.listen(8080, () => {
  console.log("Server running at http://localhost:8080");
});
