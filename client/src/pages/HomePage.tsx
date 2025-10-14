import { useNavigate } from "react-router-dom";

export default function HomePage() {
    const navigate = useNavigate();


    const handleGetStarted = () => {
        navigate("/login");
    };

    const handleCreateAccount = () => {
        navigate("/register");
    };

    return (
        <div
            style={{
                minHeight: "100vh",
                background: "#f3f4f6",
                display: "flex",
                flexDirection: "column",
            }}
        >
            {/* Navbar */}
            {/* <div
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
                                style={{
                                    color: "#6b7280",
                                    textDecoration: "none",
                                }}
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
                                style={{ color: "#6b7280", textDecoration: "none" }}
                            >
                                Quiz
                            </Link>
                        </nav>
                    </div>
                    <button
                        onClick={() => {
                            dispatch(logout());
                            navigate("/login");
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
                        Login
                    </button>
                </div>
            </div> */}

            {/* Nội dung chính */}
            <div
                style={{
                    flex: 1,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    textAlign: "center",
                    padding: "120px 16px 60px",
                }}
            >
                <h1
                    style={{
                        fontSize: 32,
                        fontWeight: 800,
                        color: "#111827",
                        marginBottom: 12,
                    }}
                >
                    Welcome to VocabApp
                </h1>
                <p style={{ color: "#6b7280", marginBottom: 28, fontSize: 16 }}>
                    Learn and practice vocabulary with flashcards and quizzes
                </p>
                <div style={{ display: "flex", gap: 16 }}>
                    <button
                        onClick={handleGetStarted}
                        style={{
                            background: "#3B82F6",
                            color: "#fff",
                            border: "none",
                            padding: "12px 20px",
                            borderRadius: 8,
                            cursor: "pointer",
                            fontWeight: 600,
                            fontSize: 15,
                            boxShadow: "rgba(59,130,246,0.3) 0px 4px 10px",
                        }}
                    >
                        Get Started
                    </button>
                    <button
                        onClick={handleCreateAccount}
                        style={{
                            background: "#22C55E",
                            color: "#fff",
                            border: "none",
                            padding: "12px 20px",
                            borderRadius: 8,
                            cursor: "pointer",
                            fontWeight: 600,
                            fontSize: 15,
                            boxShadow: "rgba(34,197,94,0.3) 0px 4px 10px",
                        }}
                    >
                        Create Account
                    </button>
                </div>
            </div>

            {/* Footer */}
            <div
                style={{
                    textAlign: "center",
                    padding: 16,
                    color: "#9ca3af",
                    borderTop: "1px solid #e5e7eb",
                    background: "#ffffff",
                }}
            >
                © 2024 VocabApp. All rights reserved.
            </div>
        </div>
    );
}
