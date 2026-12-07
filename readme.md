# Docker Commands 🐳

## Run the Node app with Redis

From the repository root, run:

```bash
docker compose up --build -d
```

Open http://localhost:3000 to see the JSON response. Redis writes its
append-only log to `/data`, mounted on the named volume `redis-data`.

Run `docker compose down` to remove the containers and keep the Redis data.
The next `docker compose up -d` reuses the same volume.

### Run with individual Docker commands

```bash
docker build -t simple-node-app .
docker network create node-app-network
docker volume create node-app-redis-data
docker run -d --name node-app-redis --network node-app-network -v node-app-redis-data:/data redis:7-alpine redis-server --appendonly yes
docker run -d --name simple-node-app --network node-app-network -p 127.0.0.1:3000:3000 -e REDIS=redis://node-app-redis:6379 simple-node-app
```

Open http://localhost:3000 to see the JSON response. The app container uses
`node-app-redis` as the Redis hostname because both containers share a network.

To remove the containers and network while keeping the Redis data:

```bash
docker rm -f simple-node-app node-app-redis
docker network rm node-app-network
```

## Create Image

```bash
docker build -t <image-name> .
```

## Create Container

```bash
docker run -d --name <container-name> <image-name>
```

## Start Container

```bash
docker start <container-name>
```

## Stop Container

```bash
docker stop <container-name>
```

## Restart Container

```bash
docker restart <container-name>
```

## Delete Container

```bash
docker rm <container-name>
```

## Force Delete Container

```bash
docker rm -f <container-name>
```

## Delete Image

```bash
docker rmi <image-name>
```

## Force Delete Image

```bash
docker rmi -f <image-name>
```

## List Images

```bash
docker images
```

## List Running Containers

```bash
docker ps
```

## List All Containers

```bash
docker ps -a
```

## View Container Logs

```bash
docker logs <container-name>
```

## Access Container

```bash
docker exec -it <container-name> sh
```

## Rename Container

```bash
docker rename <old-name> <new-name>
```

## Remove Unused Images

```bash
docker image prune
```

## Remove Stopped Containers

```bash
docker container prune
```

## Remove Unused Resources

```bash
docker system prune
```
