import amqp from 'amqplib'

import User from '../models/user.model.js'



const AMQP_URL= process.env.AMQP_URL || 'amqp://localhost:5672'
const EXCHANGE= process.env.EXCHANGE || "todo.events";


export async function startConsumers(){
    const conn= await amqp.connect(AMQP_URL)
    const ch= await conn.createChannel()
    
    await ch.assertExchange(EXCHANGE,'topic',{durable:true})

   const q= await ch.assertQueue('users.projection',{durable:true})
   
   await ch.bindQueue(q.queue, EXCHANGE,'task.*')

   await ch.prefetch(10)
   console.log('[user] consuming task');

   ch.consume(q.queue,async(msg)=>{
    if(!msg){
        return 
    }

   try {
     const rk= msg.fields.routingKey;
    const payload= JSON.parse(msg.content.toString())
    const {ownerId, taskId} = payload|| {}

    if(!ownerId || !taskId) {
        ch.ack(msg);
        return
    }

     if (rk === 'task.created') {
    await User.updateOne({ _id: ownerId }, { $addToSet: { tasks: String(taskId) } });
  } else if (rk === 'task.deleted') {
    await User.updateOne({ _id: ownerId }, { $pull: { tasks: String(taskId) } });
  }
  ch.ack(msg);
   } catch (e) {
     console.error('[user] projection error', e);
  ch.nack(msg, false, true);
   }



   })
   
   

}