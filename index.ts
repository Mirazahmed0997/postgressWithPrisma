
import "dotenv/config";

import { PrismaClient } from "./generated/prisma/client.js";
import { PrismaPg } from "@prisma/adapter-pg";

const adapter = new PrismaPg({
    connectionString: process.env.DATABASE_URL!,
});

const prisma = new PrismaClient({
    adapter,
});

async function createUser() {
    const result= await prisma.users.create({
        data:{
            name:"Isty",
            email:"istypartho@gmail.com"
        }
    })

    console.log(result)

    
}
async function usersData() {
    const userData = await prisma.users.findMany()
    console.log(userData)
}


async function userDataById() {
    const userData = await prisma.users.findUnique({
        where: {
            id: 3
        }
    })
    console.log(userData)
}

async function updateUserData(){
    const updateUser= await prisma.users.update({
        where:{
            id:2
        },
        data:{
            name:'Partho'
        }
    })
}

async function updateUsersData(){
    const updatedData= await prisma.users.updateMany(
        {
            where:{
                ProfilePhoto:null
            },
            data:{
                ProfilePhoto:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRgI3fF6_ebdidZr1lnTEvKusZLVuw2ZKsrhm_Xtxn6ZdQlOo9PBRq1v2VW&s=10'
            }
        }
    )
}

async function deleteUser(){
    const deletedUser = await prisma.users.delete({
        where:{
            id:2
        }
    })

    console.log(deletedUser)
}


// createUser()
usersData()
// userDataById()
// updateUserData()
// deleteUser()