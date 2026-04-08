import type {IQuestion} from "../ui/Question.tsx";
import {api} from "../../users/model/useAuth.ts";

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

export const createTestApi = async (data: {questions: IQuestion[], testTitle: string}) => {
    const body: ICreateTestBody = {
        title: data.testTitle,
        questions: data.questions
    }

    await api.post('/tests', body)
}