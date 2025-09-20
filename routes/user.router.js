import { Router } from "express";

const userRouter = Router();

userRouter.get('/' , (req , res) => res.send({title : 'Get All User'}));

userRouter.get('/:id' , (req , res) => res.send({title : 'Get user details'}));

userRouter.post('/' , (req , res) => res.send({title : 'create new User'}));

userRouter.put('/' , (req , res) => res.send({title : 'update User'}));

userRouter.delete('/' , (req , res) => res.send({title : 'delete User'}));

export default userRouter;