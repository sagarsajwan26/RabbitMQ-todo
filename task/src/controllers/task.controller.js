import Task from '../models/task.model.js'

import { publish } from '../utils/rabbitmq.js'


export const listTasks= async(req,res)=>{
    try {
        const items= await Task.find({ownerId:req.userId}).sort({createdAt:-1}).lean()
        return res.json(items)
    } catch (error) {
        return res.json(error.message)
    }
}


export const createTask= async(req,res)=>{
    const {title} = req.body 
    if(!title) return res.json('title is required')
        const newTask= await Task.create({
            ownerId:req.userId,
            title,
            completed:false
            })

            publish('task.created',{taskId:newTask._id.toString(),ownerId:req.userId, title:newTask.title})
            res.json({task:newTask})
    }


    export const deleteTask= async(req,res)=>{
        const {id} = req.params 
        const exists= await Task.findOne({_id:id, ownerId:req.userId})
        if(!exists) return res.status(404).json('not found')
            await Task.deleteOne({_id:id, ownerId:req.userId})
        publish('task.deleted',{taskId:id, ownerId:req.userId})

        return res.json({ok:true})
    }