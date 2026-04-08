import {FastifyInstance, FastifyReply, FastifyRequest} from 'fastify'
import { db } from '../db'
import {answers, questions, questionTypes, tests, testsQuestions} from "../db/schema";
import { eq } from 'drizzle-orm'

interface ICreateTestBody {
    title: string
    questions: IQuestionBody[]
}

interface IAnswerBody {
    text: string
    order: number
    isCorrect: boolean
}

interface IQuestionBody {
    tempId: number
    text: string
    type: 'single' | 'multiple'
    answers: IAnswerBody[]
}
export async function testsController(app: FastifyInstance) {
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
    app.get('/', async () => {
        return db.select().from(tests).all();
    })

    app.get<{ Params: {id: number}}>('/:id', async (req, reply) => {
        const test = db.select().from(tests).where(eq(tests.id, req.params.id)).get();
        if (!test) return reply.code(404).send({ error: 'Not found' })
        return test
    })

    app.post<{ Body: ICreateTestBody }>(
        '/',
        { preHandler: [authenticate]},
        async (req, reply) => {
            const { title, questions: questionsBody } = req.body
            const authorId = req.user.id

            const types = await db.select().from(questionTypes)
            const typeMap = Object.fromEntries(types.map(t => [t.title, t.id]))

            const result = await db.transaction(async tx => {
                const [newTest] = await tx
                    .insert(tests)
                    .values({title, authorId})
                    .returning();

                const createdQuestions = []

                for (const question of questionsBody) {
                    const typeId = typeMap[question.type]

                    if (!typeId) {
                        throw new Error(`Unknown question type: ${question.type}`)
                    }

                    const [newQuestion] = await tx
                        .insert(questions)
                        .values({ text: question.text, typeId })
                        .returning()

                    await tx.insert(testsQuestions).values({
                        testId: newTest.id!,
                        questionId: newQuestion.id,
                    })

                    const createdAnswers = await tx
                        .insert(answers)
                        .values(
                            question.answers.map(answer => ({
                                text: answer.text,
                                isCorrect: answer.isCorrect,
                                questionId: newQuestion.id,
                            }))
                        )
                        .returning()

                    createdQuestions.push({
                        ...newQuestion,
                        answers: createdAnswers
                    })
                }
                return {...newTest, questions: createdQuestions }
            })
            return reply.status(2001).send(result)
        })
}