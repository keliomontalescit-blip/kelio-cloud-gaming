const http = require("http");

const server = http.createServer((req, res) => {
  res.writeHead(200, {
    "Content-Type": "application/json",
    "Access-Control-Allow-Origin": "*"
  });

  res.end(JSON.stringify({
    project: "KELIO CLOUD GAMING",
    status: "Serveur en préparation",
    gpu: "NVIDIA RTX 3060",
    vram: "12 GB",
    system: "Windows 11",
    connected: false
  }));
});

server.listen(3000, () => {
  console.log("KELIO CLOUD GAMING prêt");
});
