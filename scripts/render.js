const path = require("path");
const fs = require("fs");
const Mustache = require("mustache");

const jsonPath = path.join(__dirname, "..", "resources", "data", "cv.json");
const templatePath = path.join(__dirname, "..", "resources", "templates", "default", "index.html");
const outputPath = path.join(__dirname, "..", "resources", "templates", "default", "cv.html");

const data = JSON.parse(fs.readFileSync(jsonPath, "utf8"));
const template = fs.readFileSync(templatePath, "utf8");

const output = Mustache.render(template, data);

fs.writeFileSync(outputPath, output, "utf8");

console.log("HTML generated:", outputPath);