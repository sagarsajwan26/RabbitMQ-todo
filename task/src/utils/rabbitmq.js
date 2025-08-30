import amqp from 'amqplib'

let channel= null
const AMQP_URL= process.env.AMQP_URL ||'amqp://localhost:5672'
const EXCHANGE= process.env.AMQP_EXCHANGE || "todo.events"


export async function initAMQP(){
    const conn= await amqp.connect(AMQP_URL)
    channel= await conn.createChannel()

    await channel.assertExchange(EXCHANGE, 'topic',{durable:true})
    console.log('[task ] Amqp ready');


    
}

export function publish(rk,payload){
    if(!channel)return ;
    channel.publish(EXCHANGE,rk, Buffer.from(JSON.stringify(payload)),{
        contentType:'application/json',
        persistent:true
    })
     
}