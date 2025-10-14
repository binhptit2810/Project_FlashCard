import { Link, useNavigate } from "react-router-dom";
import { useAppDispatch } from "../hooks/hooks";
import { logout } from "../slices/userSlice";

export default function QuizzPage() {
    const navigate = useNavigate();
    const dispatch = useAppDispatch();
    return (
        <div
            style={{
                display: "flex",
                flexDirection: "column",
                minHeight: "100vh",
                backgroundColor: "#f9fafb",
            }}
        >

            {/*Navbar */}
            <header
                style={{
                    position: "fixed",
                    top: 0,
                    left: 0,
                    right: 0,
                    height: 60,
                    backgroundColor: "#ffffff",
                    boxShadow: "rgba(15, 23, 42, 0.08) 0px 2px 8px",
                    zIndex: 50,
                }}
            >
                <div
                    style={{
                        maxWidth: 1100,
                        margin: "0 auto",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        height: "100%",
                        padding: "0 16px",
                    }}
                >
                    <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
                        <div style={{ fontWeight: 800, fontSize: 18 }}>VocabApp</div>
                        <nav
                            style={{
                                display: "flex",
                                alignItems: "center",
                                gap: 20,
                                fontSize: 16,
                            }}
                        >
                            <Link
                                to="/dashboard"
                                style={{ color: "#6b7280", textDecoration: "none" }}
                            >
                                Dashboard
                            </Link>
                            <Link
                                to="/categories"
                                style={{ color: "#6b7280", textDecoration: "none" }}
                            >
                                Categories
                            </Link>
                            <Link
                                to="/vocabs"
                                style={{ color: "#6b7280", textDecoration: "none" }}
                            >
                                Vocabulary
                            </Link>
                            <Link
                                to="/flashcard"
                                style={{ color: "#6b7280", textDecoration: "none" }}
                            >
                                Flashcards
                            </Link>
                            <Link
                                to="/quizz"
                                style={{
                                    color: "#3B82F6",
                                    fontWeight: 800,
                                    textDecoration: "none",
                                }}
                            >
                                Quiz
                            </Link>
                        </nav>
                    </div>

                    <button
                        onClick={() => {
                            dispatch(logout());
                            navigate("/login", { replace: true });
                        }}
                        style={{
                            background: "#e25b55",
                            color: "#fff",
                            border: "1px solid #ffffff",
                            padding: "10px 16px",
                            borderRadius: 12,
                            cursor: "pointer",
                            fontWeight: 700,
                            boxShadow: "rgba(0,0,0,0.12) 0px 2px 6px",
                        }}
                    >
                        Logout
                    </button>
                </div>
            </header>

            {/*Nội dung chính*/}
            <main
                style={{
                    flex: 1,
                    marginTop: 80,
                    padding: "20px",
                    textAlign: "center",
                    fontSize: 20,
                }}
            >
                Đây là trang Quizz
            </main>

            {/*Footer */}
            <footer
                style={{
                    textAlign: "center",
                    padding: "16px",
                    color: "#9ca3af",
                    borderTop: "1px solid #e5e7eb",
                    background: "#ffffff",
                    boxShadow: "rgba(0,0,0,0.04) 0px -2px 8px",
                }}
            >
                © 2024 VocabApp. All rights reserved.
            </footer>
        </div>
    )
}
