import IconButton from "../../../shared/icon-button/IconButton.tsx";
import {X} from "lucide-react";
import Button from "../../../shared/button/Button.tsx";


export interface IQuestion {
    tempId: number;
    text: string;
    type: 'single' | 'multiple';
    answers: {
        text: string;
        order: number;
        isCorrect: boolean;
    }[]
}

interface QuestionBaseProps {
    question: Partial<IQuestion>;
}

interface QuestionEditProps extends QuestionBaseProps {
    modeType: 'edit';
    onChangeText: (text: string) => void;
    onChangeType: (text: string) => void;
    onChangeAnswerText: (text: string, order: number) => void;
    onChangeAnswerIsCorrect: (order: number) => void;
    onAddAnswer: () => void;
    onDeleteAnswer: (order: number) => void;
}

interface QuestionDefaultProps extends QuestionBaseProps {
    modeType: 'default';
}

type QuestionProps = QuestionEditProps | QuestionDefaultProps;

export default function Question(props: QuestionProps) {
    const { question, modeType } = props;

    return (
        <div style={{
            backgroundColor: 'var(--accent-color)',
            borderRadius: '2rem',
            padding: '2rem',
            marginBottom: '2rem',
            width: '100%'
        }}>
            {modeType === 'edit' ? (
                <input
                    style={{
                        fontSize: '2.5rem',
                        width: '100%',
                        backgroundColor: 'transparent',
                        border: '1px solid var(--font-color)',
                        borderRadius: '0.5rem',
                        padding: '0.1rem 0.1rem 0.1rem 0.5rem'
                    }}
                    placeholder="Вопрос"
                    onChange={(e) => props.onChangeText(e.target.value)}
                    value={question.text ?? ""}
                />
            ) : (
                <p style={{ fontSize: '2.5rem', margin: 0, textAlign: 'start' }}>{question.text}</p>
            )}

            <div style={{ display: 'flex', flexDirection: 'column', marginTop: '1.5rem', gap: '1rem' }}>
                {question.answers?.map(answer => (
                    <div key={answer.order} style={{ display: 'flex', flexDirection: 'row', gap: '1rem', alignItems: 'center' }}>
                        <input
                            type={question.type === 'single' ? "radio" : 'checkbox'}
                            id={"" + answer.order}
                            value={"" + answer.order}
                            checked={answer.isCorrect}
                            onChange={modeType === 'edit' ? () => props.onChangeAnswerIsCorrect(answer.order) : undefined}
                            readOnly={modeType === 'default'}
                            style={{ width: '2rem', height: '2rem', marginRight: 0 }}
                        />
                        {modeType === 'edit' ? (
                            <input
                                placeholder="Ответ"
                                value={answer.text}
                                style={{ fontSize: '2rem', flex: 1, backgroundColor: 'transparent', border: '1px solid var(--font-color)', borderRadius: '0.5rem', padding: '0.1rem 0.1rem 0.1rem 0.5rem' }}
                                onChange={(e) => props.onChangeAnswerText(e.target.value, answer.order)}
                            />
                        ) : (
                            <p style={{ fontSize: '2rem', flex: 1, margin: 0, textAlign: 'start' }}>{answer.text}</p>
                        )}
                        {modeType === 'edit' && (
                            <IconButton
                                style={{ height: '100%' }}
                                disabled={question.answers && question.answers.length <= 1}
                                onClick={() => props.onDeleteAnswer(answer.order)}
                            >
                                <X size="2rem" />
                            </IconButton>
                        )}
                    </div>
                ))}

                <div style={{display: 'flex', justifyContent: 'space-between'}}>
                    {modeType === 'edit' && (
                        <Button onClick={props.onAddAnswer}>Добавить</Button>
                    )}
                    <Button
                        disabled={modeType !== 'edit'}
                        onClick={() => {
                            if (question.type === 'single' && modeType === 'edit')
                                props.onChangeType('multiple');
                            else if (modeType === 'edit')
                                props.onChangeType('single')
                    }}>{question.type === 'single' ? 'Один вариант ответа' : 'Несколько вариантов'}</Button>
                </div>
            </div>
        </div>
    );
}