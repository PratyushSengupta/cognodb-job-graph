const neo4j = require("neo4j-driver");
require("dotenv").config();

const driver = neo4j.driver(
    process.env.COGNODB_URI,
    neo4j.auth.basic(
        process.env.COGNODB_USERNAME,
        process.env.COGNODB_PASSWORD
    )
);

const verifyConnection = async () => {
    try {
        await driver.verifyConnectivity();
        console.log("CognoDB connected successfully");
    } catch (error) {
        console.error("CognoDB connection failed:", error.message);
        process.exit(1);
    }
};

module.exports = {
    driver,
    verifyConnection
};