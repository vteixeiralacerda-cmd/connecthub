import { createServer } from "https";
import { readFileSync } from "fs";
import { join } from "path";
import { parse } from "url";
import next from "next";

const dev = process.env.NODE_ENV !== "production";
const hostname = "localhost";
const port = 3000;

const certDir = join(process.env.USERPROFILE || "", "connecthub-cert");

const httpsOptions = {
  key: readFileSync(join(certDir, "key.pem")),
  cert: readFileSync(join(certDir, "cert.pem")),
};

const app = next({ dev, hostname, port });
const handle = app.getRequestHandler();

app.prepare().then(() => {
  createServer(httpsOptions, async (req, res) => {
    const parsedUrl = parse(req.url!, true);
    await handle(req, res, parsedUrl);
  }).listen(port, () => {
    console.log(`> ConnectHub rodando em https://${hostname}:${port}`);
  });
});
