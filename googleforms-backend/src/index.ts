import Fastify from 'fastify'
import jwt from '@fastify/jwt'
import cookie from '@fastify/cookie';
import {authController} from "./controller/auth";
import cors from '@fastify/cors'
import {testsController} from "./controller/tests";

async function main() {

    const app = Fastify({logger: true})

    await app.register(cors, {
        origin: true,
        credentials: true,
        methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
        allowedHeaders: ['Content-Type', 'Authorization']
    });

    app.register(cookie, {
        secret: process.env.JWT_SECRET ?? 'supersecret',
        hook: 'onRequest',
        parseOptions: {
            httpOnly: true,
            secure: false, // в разработке false, в продакшене true (HTTPS)
            sameSite: 'lax',
            path: '/'
        }
    });

    await app.register(jwt, {
        secret: process.env.JWT_SECRET ?? 'supersecret',
    })

    app.decorate('authenticate', async function(request: any, reply: any) {
        try {
            await request.jwtVerify();
        } catch (err) {
            reply.status(401).send({ error: 'Unauthorized' });
        }
    });

    await app.register(authController, {prefix: '/auth'})
    await app.register(testsController, {prefix: '/tests'})


    await app.listen({port: 3000})


}

main()