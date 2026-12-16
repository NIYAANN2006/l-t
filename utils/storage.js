
const fs = require("fs").promises;
const path = require("path");

const dataFolder = path.join(__dirname, "..", "data");

// Read data from JSON file
async function readData(fileName) {
    const filePath = path.join(dataFolder, fileName);

    const data = await fs.readFile(filePath, "utf8");

    return JSON.parse(data);
}

// Write data into JSON file
async function writeData(fileName, data) {
    const filePath = path.join(dataFolder, fileName);

    await fs.writeFile(
        filePath,
        JSON.stringify(data, null, 2)
    );
}

module.exports = { readData, writeData };
