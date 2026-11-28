
import "dotenv/config";

import { PrismaClient } from "./generated/prisma/client.js";
import { PrismaPg } from "@prisma/adapter-pg";

const adapter = new PrismaPg({
    connectionString: process.env.DATABASE_URL!,
});

const prisma = new PrismaClient({
    adapter,
});

async function main() {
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


userDataById()