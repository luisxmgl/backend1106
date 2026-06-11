const express = require("express");
const AWS = require("aws-sdk");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const s3 = new AWS.S3({ region: "us-east-1" });

app.post("/api/upload/presigned-url", (req, res) => {
  const { fileName, fileType } = req.body;

  const params = {
    Bucket: "archivacloud-p06-2026",
    Key: fileName,
    Expires: 60,
    ContentType: fileType,
  };

  const url = s3.getSignedUrl("putObject", params);
  res.json({ url });
});

app.listen(4000, () => console.log("API corriendo en http://localhost:4000"));
