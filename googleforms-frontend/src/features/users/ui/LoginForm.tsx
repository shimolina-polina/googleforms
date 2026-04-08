import { useAuth } from "../model/useAuth.ts";
import { useState } from "react";
import Button from "../../../shared/button/Button.tsx";
import ErrorDialog from "../../error-dialog/ErrorDialog.tsx";

export function LoginForm() {
    const [username, setUsername] = useState("")
    const [password, setPassword] = useState("")
    const [error, setError] = useState("")
    const { login } = useAuth();

    return (
        <form style={{backgroundColor: 'var(--accent-color)', padding: '3rem', width: 'fit-content', borderRadius: '2rem'}} onSubmit={async (e) => {
            e.preventDefault()
            try {
                await login({username: username, password: password})
                window.location.href = "/"
            } catch (error: any) {
                setError(error?.response?.data?.error ?? "Ошибка входа")
            }
        }}>
            <h1 style={{fontSize: '39px', fontWeight: 400, color: 'var(--font-color)'}}>Вход</h1>
            <div style={{display: 'flex', flexDirection: 'column', marginTop: '1rem'}}>
                <input
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder={"Логин"}
                    style={{
                        border: '1px solid var(--font-color)',
                        borderRadius: '0.5rem',
                        backgroundColor: 'transparent',
                        fontSize: '2.5rem',
                        padding: '0.5rem 0.5rem 0.5rem 1rem',
                        width: '662px'}}/>
                <input
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder={"Пароль"}
                    type="password"
                    style={{
                        border: '1px solid var(--font-color)',
                        borderRadius: '0.5rem',
                        backgroundColor: 'transparent',
                        fontSize: '2.5rem',
                        padding: '0.5rem 0.5rem 0.5rem 1rem',
                        marginTop: '41px',
                        width: '662px'}}/>
                <div style={{display: 'flex', flexDirection: 'row', marginTop: '21px', justifyContent: 'space-between', alignItems: 'center'}}>
                    <a style={{fontSize: '23px', textDecoration: 'none', color: 'var(--link-color)', whiteSpace: 'nowrap'}} href={""}>Забыли пароль?</a>
                    <Button type={"submit"} disabled={!username || !password}>Войти</Button>
                </div>

            </div>

            <ErrorDialog error={error} handleClose={() => setError("")} />
        </form>
    )
}