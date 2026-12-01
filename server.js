const cluster = require("cluster");
const http = require("http");
const os = require("os");
const {connectRedis} = require("./redis")
const PORT = 3000;

if (cluster.isPrimary) {

    const cpuCount = os.cpus().length;

    console.log(`Primary process: ${process.pid}`);
    console.log(`CPU cores: ${cpuCount}`);

    // Create workers
    for (let i = 0; i < cpuCount; i++) {

        const worker = cluster.fork();

        console.log(
            `Worker ${worker.process.pid} started`
        );
    }

    // Restart worker if it crashes
    cluster.on("exit", (worker) => {

        console.log(
            `Worker ${worker.process.pid} stopped`
        );

        const newWorker = cluster.fork();

        console.log(
            `New worker ${newWorker.process.pid} started`
        );
    });

} else {

    const server = http.createServer((req, res) => {

        res.writeHead(200, {
            "Content-Type": "application/json"
        });

        res.end(JSON.stringify({
            success: true,
            message: "Request handled successfully",
            worker: process.pid
        }));
    });

    server.listen(PORT, () => {
        connectRedis()
        console.log(
            `Worker ${process.pid} listening on port ${PORT}`
        );
    });
    
}   