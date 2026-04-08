import {useState} from "react";
import {Plus} from "lucide-react";
import IconButton from "../../shared/icon-button/IconButton.tsx";
import Question, {type IQuestion} from "../../features/questions/ui/Question.tsx";
import Button from "../../shared/button/Button.tsx";
import { useMutation } from '@tanstack/react-query'
import {createTestApi} from "../../features/questions/api/createTest.api.ts";

export default function CreateTestPage () {
    const [questions, setQuestions] = useState<IQuestion[]>([]);
    const [testTitle, setTestTitle] = useState("");
    const [currentQuestion, setCurrentQuestion] = useState<Partial<IQuestion> | undefined>(undefined);

    const handleAddQuestion = () => {
        if (currentQuestion && currentQuestion.text && currentQuestion.answers && currentQuestion.answers.length > 0) {
            const { text, type, answers } = currentQuestion as IQuestion;

            setQuestions(prev => {
                const maxId = prev.length === 0 ? 0 : Math.max(...prev.map(q => q.tempId))
                return [
                    ...prev,
                    { tempId: maxId + 1, text, type, answers }
                ]
            })

        }
        setCurrentQuestion({tempId: 0, text: "", type: 'single', answers: [{text: "", order: 0, isCorrect: false}]})
    }

    const handleChangeQuestionText = (text: string) => {
        setCurrentQuestion(prev => ({...prev, text}));
    }

    const handleChangeAnswerText = (text: string, order: number) => {
        setCurrentQuestion(prev => ({...prev, answers: [
                ...prev?.answers?.map(item => item.order === order ? {...item, text} : item) ?? [],
            ]})
        )
    }

    const handleChangeQuestionType = (text: string) => {
        if (text === 'single' || text === 'multiple') {
            setCurrentQuestion(prev => ({
                ...prev,
                type: text,
                ...(text === 'single' && {
                    answers: prev?.answers?.map(item => ({ ...item, isCorrect: false }))
                })
            }))
        }
    }

    const handleChangeAnswerIsCorrect = (order: number) => {
        setCurrentQuestion(prev => ({
            ...prev,
            answers: prev?.answers?.map(item => {
                if (prev.type === 'single') {
                    return { ...item, isCorrect: order === item.order }
                }
                return { ...item, isCorrect: item.order === order ? !item.isCorrect : item.isCorrect }
            })
        }))
    }

    const handleAddAnswer = () => {
        setCurrentQuestion(prev => {
            if (!prev) return prev
            const maxOrder = !prev.answers || prev.answers.length === 0 ? 0 : Math.max(...prev.answers?.map(answer => answer.order))
            return {
                ...prev,
                answers: [
                    ...prev.answers ?? [],
                    {
                        text: '',
                        order: maxOrder + 1,
                        isCorrect: false,
                    }
                ]
            }
        })
    }

    const handleDeleteAnswer = (order: number) => {
        setCurrentQuestion(prev => ({
            ...prev,
            answers: prev?.answers && prev?.answers?.length > 1 ? prev?.answers?.filter(answer => answer.order !== order) : prev?.answers
        }))
    }

    const mutation = useMutation({
        mutationFn: createTestApi
    })

    return (
        <section style={{height:'100%', display: 'flex', flexDirection: 'column'}}>
            <h1 style={{fontSize: '41px', marginTop: '1rem', color: 'var(--font-color)'}}>Создание нового теста</h1>
            <div style={{display: 'flex', gap: '1rem', alignItems: 'center', justifyContent: 'center', marginTop: '1rem'}}>
                <Button>Отменить</Button>
                <Button onClick={() => mutation.mutate({questions, testTitle})}>Сохранить</Button>
            </div>
            <input
                placeholder={'Название теста'}
                value={testTitle}
                onChange={(e) => setTestTitle(e.target.value)}
                style={{
                    fontSize: '2.5rem',
                    backgroundColor: 'transparent',
                    border: '1px solid var(--font-color)',
                    borderRadius: '0.5rem',
                    padding: '0.1rem 0.1rem 0.1rem 0.5rem',
                    margin: '1rem 7.5rem 0 7.5rem'
                }}
            />
            <div style={{
                border: '1px solid var(--font-color)',
                margin: '2rem 7.5rem 4.5rem 7.5rem',
                borderRadius: '2rem',
                padding: '3rem 6.5rem 2rem 6.5rem',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
            }}>
                <IconButton
                    disabled={(!currentQuestion?.text || currentQuestion?.answers?.some(answer => !answer.text) || !currentQuestion.answers?.some(answer => answer.isCorrect)) && !!currentQuestion}
                    onClick={handleAddQuestion}
                    style={{
                        backgroundColor: 'var(--accent-color)',
                        width: '6.5rem',
                        height: '6.5rem',
                        fontSize: '6rem',
                        lineHeight: '6rem',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        borderRadius: '50%',
                        margin: 0,
                        border: 0,
                        marginBottom: '1rem'
                    }}>
                    <Plus size={'6rem'} />
                </IconButton>
                {!!currentQuestion &&
                    <Question
                        modeType="edit"
                        question={currentQuestion}
                        onChangeText={handleChangeQuestionText}
                        onChangeAnswerText={handleChangeAnswerText}
                        onChangeAnswerIsCorrect={handleChangeAnswerIsCorrect}
                        onAddAnswer={handleAddAnswer}
                        onDeleteAnswer={handleDeleteAnswer}
                        onChangeType={handleChangeQuestionType}
                    />}
                {questions.length > 0 && questions.map(question => (
                    <Question key={question.tempId} modeType={"default"} question={question}/>
                ))}

            </div>
        </section>
    )
}