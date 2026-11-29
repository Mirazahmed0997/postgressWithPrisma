
import "dotenv/config";

import { PrismaClient } from "./generated/prisma/client.js";
import { PrismaPg } from "@prisma/adapter-pg";

const adapter = new PrismaPg({
    connectionString: process.env.DATABASE_URL!,
});

const prisma = new PrismaClient({
    adapter,
});

async function createManyUser() {
    const result= await prisma.users.createMany({
        data:[{
            name:"IstyPartho",
            email:"istypartho@gmail.com"
        },
        {
            name:"Rakib",
            email:"rakib@gmail.com"
        },
        {
            name:"Mizan",
            email:"mizan@gmail.com"
        }
    ]
    })

    console.log(result)
}


async function getAllData(){
    const users= await prisma.users.findMany({
        orderBy:{
            id:'asc',
        }
    })
    console.log(users)
}

async function searchData(){
    const result= await prisma.users.findMany({
        where:{
            email:{
                contains:"is",
                mode:"insensitive"
            }
        }
    })

    console.log(result)
}


// createManyUser()
// getAllData()
searchData()