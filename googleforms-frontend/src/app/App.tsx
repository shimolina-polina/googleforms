import {useEffect} from "react";
import {useAuth} from "../features/users/model/useAuth.ts";
import LoginPage from "../pages/login/LoginPage.tsx";
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import CreateTestPage from "../pages/createtest/CreateTestPage.tsx";
import Layout from "../pages/layout/Layout.tsx";
import {QueryClient, QueryClientProvider} from "@tanstack/react-query";

function App() {
    const { checkAuth } = useAuth();

    useEffect(() => {
        checkAuth()
    }, []);
    const queryClient = new QueryClient()
    return (
        <QueryClientProvider client={queryClient}>
            <BrowserRouter>
                <Routes>
                    <Route path="/login" element={<LoginPage />} />
                    <Route path="/" element={<Layout />} >
                        <Route index element={<CreateTestPage />} />
                    </Route>
                </Routes>
            </BrowserRouter>
        </QueryClientProvider>
    )
}

export default App
