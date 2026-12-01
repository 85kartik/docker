const {createClient} = require("redis")

const redisClient = createClient({
	url:process.env.REDIS,
})

redisClient.on("error",(error)=>{
	console.log("Redis error: ",error.message);
})

async function connectRedis(){
	await redisClient.connect();
	console.log("connected to redis")
}

module.exports = {redisClient,connectRedis}