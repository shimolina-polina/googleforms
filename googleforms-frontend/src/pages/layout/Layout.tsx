import {Outlet} from "react-router-dom";
import {useUser} from "../../features/users/model/useUser.ts";
import {useAuth} from "../../features/users/model/useAuth.ts";

export default function Layout () {
    const { user } = useUser();
    const { logout } = useAuth();

    return (
        <div style={{display: "flex", flexDirection: "column", backgroundColor: 'var(--background-color)', height: '100vh'}}>
            <div style={{backgroundColor: 'var(--accent-color)', width: '100vw', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '1rem 1rem', gap: '1rem'}}>
                <span style={{color: 'var(--font-color)'}}>Добро пожаловать, {user.username}!</span>
                <span onClick={logout} style={{cursor: 'pointer', color: 'var(--font-color)'}}>Выйти</span>
            </div>
            <div style={{flex: 1}}>
                <Outlet />
            </div>

        </div>
    )
}