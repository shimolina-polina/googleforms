import {sqliteTable, integer, text, primaryKey} from 'drizzle-orm/sqlite-core'

export const users = sqliteTable("users", {
    id: integer('id').primaryKey({ autoIncrement: true }),
    username: text('username').notNull().unique(),
    passwordHash: text('password_hash').notNull(),
});

export const answers = sqliteTable("answers", {
    id: integer('id').primaryKey({ autoIncrement: true }),
    text: text('text'),
    isCorrect: integer('isCorrect', { mode: 'boolean'})
        .notNull()
        .default(false),
    questionId: integer('question_id')
        .notNull()
        .references(() => questions.id, {
            onDelete: 'cascade',
        }),
})

export const questionTypes = sqliteTable("question_types", {
    id: integer('id').primaryKey({ autoIncrement: true }),
    title: text('title'),
})

export const questions = sqliteTable("questions", {
    id: integer('id').primaryKey({ autoIncrement: true }),
    text: text('text'),
    typeId: integer('type_id').notNull().references(() => questionTypes.id),

})

export const tests = sqliteTable("tests", {
    id: integer('id'),
    title: text('title'),
    authorId: integer('author_id').notNull().references(() => users.id),
})

export const testsQuestions = sqliteTable("test_questions", {
    testId: integer('test_id').notNull().references(() => tests.id, {onDelete: 'cascade'}),
    questionId: integer('question_id').notNull().references(() => questions.id, {onDelete: 'cascade'}),
}, (table) => ({
    pk: primaryKey({ columns: [table.testId, table.questionId]})
}))

