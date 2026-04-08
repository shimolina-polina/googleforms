import { db } from '../db'
import { questionTypes } from './schema'

async function seed() {
    await db.insert(questionTypes).values([
        { id: 1, title: 'single' },
        { id: 2, title: 'multiple' },
    ])
    console.log('Seeded question_types')
}

seed()