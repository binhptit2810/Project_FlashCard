import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../hooks/hooks";
import { logout } from "../slices/userSlice";
import {
    fetchFlashcards,
    markAsLearned,
    nextCard,
    prevCard,
} from "../slices/flashcardSlice";

export default function FlashcardPage() {
    const dispatch = useAppDispatch();
    const navigate = useNavigate();
    // Lấy state từ Redux
    const { items, loading, currentIndex } = useAppSelector((s) => s.flashcards);
    //Trạng thái lật thẻ (true = đang xem mặt sau)
    const [flipped, setFlipped] = useState(false);
    useEffect(() => {
        dispatch(fetchFlashcards());
    }, [dispatch]);
    // thẻ hiện tại
    const current = items[currentIndex];
    // tổng số flashcard
    const total = items.length;
    // số từ đã học
    const learnedCount = items.filter((v) => v.isLearned).length;
    //tiến trình học
    const progressPercent = total > 0 ? (learnedCount / total) * 100 : 0;

    return (
        <div
            style={{
                minHeight: "100vh",
                background: "#f3f4f6",
                display: "flex",
                flexDirection: "column",
            }}
        >
            {/* NAVBAR*/}
            <div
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
                    {/* Logo + Menu */}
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
                            {/* Các liên kết menu */}
                            <Link to="/dashboard" style={{ color: "#6b7280", textDecoration: "none" }}>
                                Dashboard
                            </Link>
                            <Link to="/categories" style={{ color: "#6b7280", textDecoration: "none" }}>
                                Categories
                            </Link>
                            <Link to="/vocabs" style={{ color: "#6b7280", textDecoration: "none" }}>
                                Vocabulary
                            </Link>
                            <Link
                                to="/flashcard"
                                style={{
                                    color: "#3B82F6",
                                    fontWeight: 800,
                                    textDecoration: "none",
                                }}
                            >
                                Flashcards
                            </Link>
                            <Link to="/quizz" style={{ color: "#6b7280", textDecoration: "none" }}>
                                Quiz
                            </Link>
                        </nav>
                    </div>

                    {/* Nút Logout */}
                    <button
                        onClick={() => {
                            dispatch(logout());
                            // ✅ replace:true để không cho quay lại sau logout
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
            </div>

            {/* nội dung */}
            <div
                style={{
                    flex: 1,
                    marginTop: 100,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    textAlign: "center",
                }}
            >
                {/* Tiêu đề và ô lọc */}
                <div style={{ width: 1232, textAlign: "left", marginBottom: 24 }}>
                    <h1
                        style={{
                            fontSize: 28,
                            fontWeight: 800,
                            color: "#111827",
                            marginBottom: 12,
                        }}
                    >
                        Flashcard Learning
                    </h1>

                    {/* Ô lọc*/}
                    <select
                        defaultValue="all"
                        style={{
                            width: "100%",
                            height: "38px",
                            padding: "10px 14px",
                            borderRadius: 8,
                            border: "1px solid #e5e7eb",
                            background: "#f9fafb",
                            color: "#374151",
                            fontSize: 15,
                            outline: "none",
                            boxShadow: "inset 0 1px 2px rgba(0,0,0,0.03)",
                            cursor: "pointer",
                        }}
                    >
                        <option value="all">All Categories</option>
                        <option value="animals">Animals</option>
                        <option value="fruits">Fruits</option>
                        <option value="jobs">Jobs</option>
                    </select>
                </div>

                {/*flashcard */}
                {loading ? (
                    <div>Đang tải...</div>
                ) : !current ? (
                    <div>Không có dữ liệu</div>
                ) : (
                    <>
                        {/*Thẻ flashcard */}
                        <div
                            onClick={() => setFlipped(!flipped)}
                            style={{
                                width: 672,
                                height: 300,
                                perspective: "1000px",
                                margin: "0 auto",
                                cursor: "pointer",
                            }}
                        >
                            <div
                                style={{
                                    position: "relative",
                                    width: "100%",
                                    height: "100%",
                                    textAlign: "center",
                                    transition: "transform 0.6s",
                                    transformStyle: "preserve-3d",
                                    transform: flipped ? "rotateY(180deg)" : "none",
                                }}
                            >
                                {/* Mặt trước (từ tiếng Anh) */}
                                <div
                                    style={{
                                        position: "absolute",
                                        width: "100%",
                                        height: "100%",
                                        backfaceVisibility: "hidden",
                                        background: "#fff",
                                        borderRadius: 16,
                                        boxShadow: "rgba(0,0,0,0.1) 0px 4px 12px",
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "center",
                                        fontSize: 22,
                                        fontWeight: 700,
                                        color: "#111827",
                                    }}
                                >
                                    {current.word}
                                </div>

                                {/* Mặt sau (nghĩa tiếng Việt) */}
                                <div
                                    style={{
                                        position: "absolute",
                                        width: "100%",
                                        height: "100%",
                                        backfaceVisibility: "hidden",
                                        background: "#fff",
                                        borderRadius: 16,
                                        boxShadow: "rgba(0,0,0,0.1) 0px 4px 12px",
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "center",
                                        fontSize: 22,
                                        fontWeight: 700,
                                        color: "#111827",
                                        transform: "rotateY(180deg)",
                                    }}
                                >
                                    {current.meaning}
                                </div>
                            </div>
                        </div>

                        {/* 🔘 Nút điều khiển chuyển thẻ và đánh dấu đã học */}
                        <div style={{ marginTop: 20, display: "flex", gap: 12 }}>
                            <button
                                onClick={() => {
                                    setFlipped(false);
                                    dispatch(prevCard());
                                }}
                                style={{
                                    padding: "10px 16px",
                                    background: "#3B82F6",
                                    color: "#fff",
                                    border: "none",
                                    borderRadius: 6,
                                    cursor: "pointer",
                                }}
                            >
                                Previous
                            </button>

                            {/* Mark as Learned: toggle trạng thái học */}
                            <button
                                onClick={() =>
                                    dispatch(
                                        markAsLearned({
                                            id: current.id!,
                                            currentStatus: current.isLearned,
                                        })
                                    )
                                }
                                style={{
                                    padding: "10px 16px",
                                    background: current.isLearned ? "#9ca3af" : "#22c55e",
                                    color: "#fff",
                                    border: "none",
                                    borderRadius: 6,
                                    cursor: "pointer",
                                }}
                            >
                                {current.isLearned ? "Learned" : "Mark as learned"}
                            </button>

                            <button
                                onClick={() => {
                                    setFlipped(false);
                                    dispatch(nextCard());
                                }}
                                style={{
                                    padding: "10px 16px",
                                    background: "#3B82F6",
                                    color: "#fff",
                                    border: "none",
                                    borderRadius: 6,
                                    cursor: "pointer",
                                }}
                            >
                                Next
                            </button>
                        </div>

                        {/* 📊 Thanh tiến trình học */}
                        <div style={{ width: 400, marginTop: 24 }}>
                            <p
                                style={{
                                    marginBottom: 4,
                                    textAlign: "left",
                                    fontWeight: 600,
                                    color: "#111827",
                                }}
                            >
                                Progress
                            </p>
                            <div
                                style={{
                                    background: "#e5e7eb",
                                    borderRadius: 8,
                                    height: 8,
                                    overflow: "hidden",
                                }}
                            >
                                <div
                                    style={{
                                        width: `${progressPercent}%`,
                                        height: "100%",
                                        background: "#3B82F6",
                                        transition: "width 0.3s ease",
                                    }}
                                ></div>
                            </div>
                            <p style={{ textAlign: "right", marginTop: 4, color: "#111827" }}>
                                {learnedCount}/{total}
                            </p>
                        </div>

                        {/* 📚 Danh sách từ vựng (Word List) */}
                        <div
                            style={{
                                width: 1232,
                                marginTop: 40,
                                textAlign: "left",
                            }}
                        >
                            <h3
                                style={{
                                    fontSize: 18,
                                    fontWeight: 700,
                                    color: "#111827",
                                    marginBottom: 12,
                                }}
                            >
                                Word List
                            </h3>
                            <table
                                style={{
                                    width: "100%",
                                    background: "#fff",
                                    borderCollapse: "collapse",
                                    borderRadius: 8,
                                    boxShadow: "rgba(0,0,0,0.08) 0px 4px 12px",
                                    overflow: "hidden",
                                }}
                            >
                                <thead
                                    style={{
                                        background: "#f3f4f6",
                                        color: "#6B7280",
                                        textAlign: "left",
                                    }}
                                >
                                    <tr>
                                        <th style={{ padding: "10px 12px" }}>WORD</th>
                                        <th style={{ padding: "10px 12px" }}>MEANING</th>
                                        <th style={{ padding: "10px 12px" }}>STATUS</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {items.map((v) => (
                                        <tr key={v.id} style={{ borderTop: "1px solid #e5e7eb" }}>
                                            <td style={{ padding: "10px 12px" }}>{v.word}</td>
                                            <td style={{ padding: "10px 12px", color: "#6b7280" }}>
                                                {v.meaning}
                                            </td>
                                            <td
                                                style={{
                                                    padding: "10px 12px",
                                                    color: v.isLearned ? "#22c55e" : "#6B7280",
                                                    fontWeight: 600,
                                                }}
                                            >
                                                {v.isLearned ? "Learned" : "Not Learned"}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </>
                )}
            </div>

            {/* ⚓ Footer cố định cuối trang */}
            <footer
                style={{
                    textAlign: "center",
                    padding: "16px",
                    color: "#9ca3af",
                    borderTop: "1px solid #e5e7eb",
                    background: "#ffffff",
                    marginTop: "auto",
                    boxShadow: "rgba(0,0,0,0.04) 0px -2px 8px",
                }}
            >
                © 2024 VocabApp. All rights reserved.
            </footer>
        </div>
    );
}
