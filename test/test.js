const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const rootDir = path.resolve(__dirname, "..");

describe("FileVault AWS S3 app", function () {
  const appDir = path.join(rootDir, "src", "aws-s3");

  it("has a valid package.json with AWS S3 dependencies", function () {
    const pkg = JSON.parse(fs.readFileSync(path.join(appDir, "package.json"), "utf8"));
    assert.equal(pkg.name, "filevault-aws-s3");
    assert.equal(pkg.main, "index.js");
    assert.ok(pkg.dependencies["@aws-sdk/client-s3"]);
    assert.ok(pkg.dependencies["@aws-sdk/lib-storage"]);
    assert.ok(pkg.dependencies.express);
    assert.ok(pkg.dependencies.multer);
    assert.ok(pkg.dependencies.dotenv);
  });

  it("has valid JSON in filesData.json", function () {
    const data = JSON.parse(fs.readFileSync(path.join(appDir, "filesData.json"), "utf8"));
    assert.equal(typeof data, "object");
    assert.notEqual(data, null);
  });

  it("includes required entry, frontend, and env example files", function () {
    for (const file of ["index.js", ".env.example", "public/app.js", "public/index.html", "public/styles.css"]) {
      assert.ok(fs.existsSync(path.join(appDir, file)), `Missing ${file}`);
    }
  });
});

describe("FileVault Azure Blob Storage app", function () {
  const appDir = path.join(rootDir, "src", "azure-sa");

  it("has a valid package.json with Azure Blob dependencies", function () {
    const pkg = JSON.parse(fs.readFileSync(path.join(appDir, "package.json"), "utf8"));
    assert.equal(pkg.name, "filevault-azure-blob");
    assert.equal(pkg.main, "index.js");
    assert.ok(pkg.dependencies["@azure/storage-blob"]);
    assert.ok(pkg.dependencies.express);
    assert.ok(pkg.dependencies.multer);
    assert.ok(pkg.dependencies.dotenv);
  });

  it("has valid JSON in filesData.json", function () {
    const data = JSON.parse(fs.readFileSync(path.join(appDir, "filesData.json"), "utf8"));
    assert.equal(typeof data, "object");
    assert.notEqual(data, null);
  });

  it("includes required entry, frontend, and env example files", function () {
    for (const file of ["index.js", ".env.example", "public/app.js", "public/index.html", "public/styles.css"]) {
      assert.ok(fs.existsSync(path.join(appDir, file)), `Missing ${file}`);
    }
  });
});