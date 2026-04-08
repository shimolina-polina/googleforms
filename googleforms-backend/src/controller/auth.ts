import {FastifyInstance, FastifyReply, FastifyRequest} from 'fastify'
import {db} from '../db'
import {eq} from 'drizzle-orm'
import {users} from "../db/schema";
import bcrypt from 'bcrypt'

export async function authController(app: FastifyInstance) {
    async function authenticate(req: FastifyRequest, reply: FastifyReply) {
        try {
            const token = req.cookies?.token;

            if (!token) {
                return reply.status(401).send({ error: 'No token found in cookies' });
            }
            req.user = app.jwt.verify(token);

        } catch (err) {
            reply.send(err)
        }
    }
    app.post<{ Body: { username: string, password: string } }>('/login', async (req, reply) => {
        try {
            const {username, password} = req.body
            const [existingUser] = await db.select().from(users).where(eq(users.username, username)).execute()
            let user;
            if (!existingUser) {
                const passwordHash = await bcrypt.hash(password, 10)
                const [newUser] = await db.insert(users).values({username, passwordHash}).returning()
                user = newUser
            } else {
                const valid = await bcrypt.compare(password, existingUser.passwordHash)
                if (!valid) {
                    return reply.code(401).send({error: 'Неверный пароль'})
                }
                user = existingUser
            }
            const token = app.jwt.sign(
                {id: user.id, username},
                {expiresIn: '7d'}
            )
            reply.setCookie('token', token, {
                httpOnly: true,
                secure: false,
                sameSite: 'lax',
                path: '/',
                maxAge: 7 * 24 * 60 * 60
            });

            return reply.code(200).send({user: { id: user.id, username: user.username }})

        } catch (err) {
            console.error('Login error:', err);
            return reply.code(500).send({ error: 'Internal server error' });

        }
    })

    app.post('/logout', async (req, reply) => {
        reply.clearCookie('token', { path: '/' });
        return reply.code(200).send({ success: true });
    });

    app.get('/me', {preHandler: [authenticate]}, async (req, reply) => {
        try {
            const token = req.cookies.token;
            if (!token) {
                return reply.code(401).send({ error: 'Not authenticated' });
            }
            const decoded = app.jwt.verify(token) as {id: number};
            const user = db.select().from(users).where(eq(users.id, decoded.id)).get();

            if (!user) {
                return reply.code(401).send({ error: 'User not found' });
            }

            return reply.code(200).send({
                user: { id: user.id, username: user.username }
            });
        } catch (err) {
            return reply.code(401).send({ error: 'Invalid token' });
        }
    })
}