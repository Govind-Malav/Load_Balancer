import express from 'express';
import cluster from 'cluster';
import os from 'os';
import http from 'http';

const app = express();
const totalCPUs = os.cpus().length;
const server = http.createServer(app);


if(cluster.isPrimary){
    cluster.schedulingPolicy = cluster.SCHED_RR;
    console.log(`Primary ${process.pid} is running`);
    console.log(`Total CPUs: ${totalCPUs}`);
    for(let i=0; i<totalCPUs; i++){
        cluster.fork();
    }
    cluster.on('exit', (worker) => {
        console.log(`Worker ${worker.process.pid} died`);
        cluster.fork();
    });

}else{
    app.get('/', (req, res) => {
        console.log(`Worker ${process.pid} is handling the request`);
        const start = Date.now();
        while(Date.now() - start < 5000){}
        res.send('handled by worker ' + process.pid);
    });
    
    server.listen(4000, () => {
      console.log(`Server is running on port 4000`);
    });
}

