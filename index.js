import "dotenv/config";
import pkg from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import express from 'express';
const { PrismaClient } = pkg;
const adapter = new PrismaPg({
    connectionString: process.env.DATABASE_URL,
});

const prisma = new PrismaClient({ adapter });
const app = express();
app.use(express.json());

app.post("/users", async (req, res) => {
    try {
        const { name, email } = req.body;

        const user = await prisma.user.create({
            data: {
                name,
                email
            }
        });

        res.json(user);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

async function main() {
    await prisma.$connect();
}


main().then(() => {
    app.listen(3000, () => {
        console.log("Server is running on http://localhost:3000");
    });
})
    .catch((error) => {
        console.error("Error connecting to the database:", error);
    });
