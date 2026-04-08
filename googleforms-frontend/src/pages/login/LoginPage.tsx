import {LoginForm} from "../../features/users/ui/LoginForm.tsx";

export default function LoginPage () {
    return (
        <div style={{display: "flex", alignItems: "center", justifyContent: "center", width: "100%", height: "100vh", backgroundColor: 'var(--background-color)'}}>
            <LoginForm />
        </div>
    )
}