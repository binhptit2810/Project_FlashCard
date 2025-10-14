// Import các hook, slice, và hàm Redux cần thiết
import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../hooks/hooks";
import {
    fetchVocabs,
    setSearch as setVocabSearch,
    setCategoryFilter,
    createVocab,
    updateVocab,
    deleteVocab,
    type VocabItem,
} from "../slices/vocabsSlice";
import { fetchCategories, type Category } from "../slices/categoriesSlice";
import { logout } from "../slices/userSlice";

export default function VocabsPage() {
    // Khai báo biến dispatch và navigate
    const dispatch = useAppDispatch();
    const navigate = useNavigate();

    // Lấy dữ liệu từ Redux store
    const { items, loading, search, categoryFilter } = useAppSelector((s) => s.vocabs);
    const { items: categories } = useAppSelector((s) => s.categories);

    // State cục bộ quản lý tìm kiếm, danh mục, form và modal
    const [searchText, setSearchText] = useState(search);
    const [selectedCategory, setSelectedCategory] = useState<string | number | "all">(categoryFilter);
    const [isAddOpen, setIsAddOpen] = useState(false);
    const [isEditOpen, setIsEditOpen] = useState<null | VocabItem>(null);
    const [isDeleteOpen, setIsDeleteOpen] = useState<null | VocabItem>(null);
    const [form, setForm] = useState<VocabItem>({ word: "", meaning: "", categoryId: undefined });

    // Lấy danh sách categories khi component mount
    useEffect(() => {
        dispatch(fetchCategories({}));
    }, [dispatch]);

    // Lấy danh sách từ vựng khi search hoặc category thay đổi
    useEffect(() => {
        dispatch(fetchVocabs({ search, categoryId: categoryFilter }));
    }, [dispatch, search, categoryFilter]);

    // Delay khi gõ tìm kiếm để tránh gọi API liên tục
    useEffect(() => {
        const t = setTimeout(() => {
            dispatch(setVocabSearch(searchText));
        }, 300);
        return () => clearTimeout(t);
    }, [dispatch, searchText]);

    // Cập nhật category filter vào store
    useEffect(() => {
        dispatch(setCategoryFilter(selectedCategory));
    }, [dispatch, selectedCategory]);

    // Map danh sách category để hiển thị tên
    const categoryMap = useMemo(() => {
        const map: Record<string, string> = {};
        categories.forEach((c: Category) => {
            if (c.id != null) map[String(c.id)] = c.name;
        });
        return map;
    }, [categories]);

    // Mở modal thêm mới
    const openAdd = () => {
        setForm({ word: "", meaning: "", categoryId: undefined });
        setIsAddOpen(true);
    };

    // Thêm từ mới
    const [duplicateModal, setDuplicateModal] = useState(false)



    // Thêm từ mới (có kiểm tra trùng)
    const submitAdd = async () => {
        if (!form.word.trim() || !form.meaning.trim()) return;

        try {
            await dispatch(
                createVocab({
                    word: form.word.trim(),
                    meaning: form.meaning.trim(),
                    categoryId: form.categoryId || undefined,
                })
            ).unwrap();
            setIsAddOpen(false);
        } catch (error: any) {
            if (error === "Từ vựng này đã tồn tại!") {
                setDuplicateModal(true);
            } else {
                alert(error);
            }
        }
    };

    // Sửa từ vựng
    // const [duplicateModal, setDuplicateModal] = useState(false)
    const submitEdit = async () => {
        if (!isEditOpen) return;
        try {
            await dispatch(updateVocab({ id: isEditOpen.id, ...form })).unwrap();
            setIsEditOpen(null);
        } catch (error: any) {
            if (error === "Từ vựng này đã tồn tại!") {
                setDuplicateModal(true);
            } else {
                alert(error);
            }
        }
    };
    // Xác nhận xóa từ vựng
    const confirmDelete = async () => {
        if (!isDeleteOpen?.id) return;
        await dispatch(deleteVocab(isDeleteOpen.id));
        setIsDeleteOpen(null);
    };

    return (
        <div style={{ minHeight: "100vh", background: "#f3f4f6", display: "flex", flexDirection: "column" }}>
            {/* Thanh Navbar cố định trên cùng */}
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
                    <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
                        <div style={{ fontWeight: 800, fontSize: 18 }}>VocabApp</div>
                        <nav style={{ display: "flex", alignItems: "center", gap: 20, fontSize: 16 }}>
                            <Link to="/dashboard" style={{ color: "#6b7280", textDecoration: "none" }}>Dashboard</Link>
                            <Link to="/categories" style={{ color: "#6b7280", textDecoration: "none" }}>Categories</Link>
                            <Link to="/vocabs" style={{ color: "#3B82F6", fontWeight: 800, textDecoration: "none" }}>Vocabulary</Link>
                            <Link to="/flashcard" style={{ color: "#6b7280", textDecoration: "none" }}>Flashcards</Link>
                            <Link to="/quizz" style={{ color: "#6b7280", textDecoration: "none" }}>Quiz</Link>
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
                        Logout
                    </button>
                </div>
            </div>

            {/* Nội dung chính */}
            <div style={{ maxWidth: 1100, margin: "92px auto 24px", padding: 16, width: "100%", flex: 1 }}>
                <div style={{ background: "#ffffff", borderRadius: 12, boxShadow: "rgba(15, 23, 42, 0.08) 0px 2px 8px", padding: 16 }}>
                    {/* Tiêu đề + nút thêm từ */}
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
                        <div style={{ fontSize: 20, fontWeight: 800, color: "#111827" }}>Vocabulary Words</div>
                        <button
                            onClick={openAdd}
                            style={{
                                background: "#22C55E",
                                color: "#fff",
                                padding: "10px 16px",
                                borderRadius: 8,
                                border: "none",
                                fontWeight: 700,
                                cursor: "pointer",
                            }}
                        >
                            Add New Word
                        </button>
                    </div>

                    {/* Bộ lọc + ô tìm kiếm */}
                    <div style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: 12 }}>
                        <select
                            value={selectedCategory as any}
                            onChange={(e) => setSelectedCategory(e.target.value)}
                            style={{
                                width: "100%",
                                padding: 12,
                                borderRadius: 10,
                                border: "1px solid #e5e7eb",
                                background: "#f9fafb",
                                boxShadow: "inset 0 1px 2px rgba(15,23,42,0.05)",
                                outline: "none",
                            }}
                        >
                            <option value="all">All Categories</option>
                            {categories.map((c) => (
                                <option key={String(c.id)} value={String(c.id)}>
                                    {c.name}
                                </option>
                            ))}
                        </select>

                        <input
                            value={searchText}
                            onChange={(e) => setSearchText(e.target.value)}
                            placeholder="Search vocabulary..."
                            style={{
                                width: "97%",
                                padding: 12,
                                borderRadius: 10,
                                border: "1px solid #e5e7eb",
                                background: "#f9fafb",
                                boxShadow: "inset 0 1px 2px rgba(15,23,42,0.05)",
                                outline: "none",
                            }}
                        />
                    </div>

                    {/* Danh sách từ vựng */}
                    <div style={{ background: "#fff", borderRadius: 10, overflow: "hidden", boxShadow: "rgba(15,23,42,0.06) 0 1px 2px inset" }}>
                        <div style={{ display: "grid", gridTemplateColumns: "2fr 3fr 2fr 1fr", padding: "12px 16px", fontSize: 12, color: "#6b7280", background: "#f3f4f6" }}>
                            <div>WORD</div>
                            <div>MEANING</div>
                            <div>CATEGORY</div>
                            <div>ACTIONS</div>
                        </div>

                        {/* Hiển thị dữ liệu */}
                        {loading ? (
                            <div style={{ padding: 16 }}>Đang tải...</div>
                        ) : items.length === 0 ? (
                            <div style={{ padding: 16, color: "#6b7280" }}>Không có từ vựng</div>
                        ) : (
                            items.map((v) => (
                                <div
                                    key={String(v.id)}
                                    style={{
                                        display: "grid",
                                        gridTemplateColumns: "2fr 3fr 2fr 1fr",
                                        padding: "14px 16px",
                                        borderTop: "1px solid #f1f5f9",
                                        alignItems: "center",
                                    }}
                                >
                                    <div>{v.word}</div>
                                    <div style={{ color: "#374151" }}>{v.meaning}</div>
                                    <div style={{ color: "#6b7280" }}>{categoryMap[String(v.categoryId || "")] || "—"}</div>
                                    <div style={{ display: "flex", gap: 16, justifyContent: "flex-end" }}>
                                        <button
                                            onClick={() => {
                                                setForm({ word: v.word, meaning: v.meaning, categoryId: v.categoryId, id: v.id });
                                                setIsEditOpen(v);
                                            }}
                                            style={{ background: "transparent", border: "none", color: "#3B82F6", padding: 0, cursor: "pointer" }}
                                        >
                                            Edit
                                        </button>
                                        <button
                                            onClick={() => setIsDeleteOpen(v)}
                                            style={{ background: "transparent", border: "none", color: "#EF4444", padding: 0, cursor: "pointer" }}
                                        >
                                            Delete
                                        </button>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                </div>
            </div>

            {/* Footer*/}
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

            {/* Modal thêm/sửa từ */}
            {(isAddOpen || isEditOpen) && (
                <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.45)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <div style={{ width: 520, background: "#fff", borderRadius: 12, boxShadow: "rgba(15, 23, 42, 0.2) 0px 8px 24px" }}>
                        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "12px 16px", borderBottom: "1px solid #e5e7eb" }}>
                            <div style={{ fontWeight: 700 }}>{isEditOpen ? "Edit Word" : "Add New Word"}</div>
                            <button onClick={() => { setIsAddOpen(false); setIsEditOpen(null); }} style={{ background: "transparent", border: "none", fontSize: 18, lineHeight: 1, cursor: "pointer", color: "#6b7280" }}>×</button>
                        </div>
                        <div style={{ padding: 16, display: "flex", flexDirection: "column", gap: 12 }}>
                            <input value={form.word || ""} onChange={(e) => setForm((f) => ({ ...f, word: e.target.value }))} placeholder="Word" style={{ padding: 10, borderRadius: 8, border: "1px solid #e5e7eb" }} />
                            <input value={form.meaning || ""} onChange={(e) => setForm((f) => ({ ...f, meaning: e.target.value }))} placeholder="Meaning" style={{ padding: 10, borderRadius: 8, border: "1px solid #e5e7eb" }} />
                            <select
                                value={form.categoryId ? String(form.categoryId) : ""}
                                onChange={(e) => setForm((f) => ({ ...f, categoryId: e.target.value || undefined }))}
                                style={{ padding: 10, borderRadius: 8, border: "1px solid #e5e7eb" }}
                            >
                                <option value="">Select Category</option>
                                {categories.map((c) => (
                                    <option key={String(c.id)} value={String(c.id)}>
                                        {c.name}
                                    </option>
                                ))}
                            </select>
                        </div>
                        <div style={{ display: "flex", justifyContent: "flex-end", gap: 8, padding: 16, borderTop: "1px solid #e5e7eb" }}>
                            <button onClick={() => { setIsAddOpen(false); setIsEditOpen(null); }} style={{ padding: "8px 12px", borderRadius: 8, border: "1px solid #e5e7eb", background: "#fff", color: "#374151" }}>Cancel</button>
                            <button onClick={isEditOpen ? submitEdit : submitAdd} style={{ padding: "8px 12px", borderRadius: 8, background: "#3B82F6", color: "#fff", border: "none", fontWeight: 700 }}>Save</button>
                        </div>
                    </div>
                </div>
            )}

            {/* Modal xóa từ */}
            {isDeleteOpen && (
                <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.45)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <div style={{ width: 440, background: "#fff", borderRadius: 12, boxShadow: "rgba(15, 23, 42, 0.2) 0px 8px 24px" }}>
                        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "12px 16px", borderBottom: "1px solid #e5e7eb" }}>
                            <div style={{ fontWeight: 700 }}>Delete Word</div>
                            <button onClick={() => setIsDeleteOpen(null)} style={{ background: "transparent", border: "none", fontSize: 18, lineHeight: 1, cursor: "pointer", color: "#6b7280" }}>×</button>
                        </div>
                        <div style={{ padding: 16, color: "#374151" }}>Are you sure you want to delete this word?</div>
                        <div style={{ display: "flex", justifyContent: "flex-end", gap: 8, padding: 16, borderTop: "1px solid #e5e7eb" }}>
                            <button onClick={() => setIsDeleteOpen(null)} style={{ padding: "8px 12px", borderRadius: 8, border: "1px solid #e5e7eb", background: "#fff", color: "#374151" }}>Cancel</button>
                            <button onClick={confirmDelete} style={{ padding: "8px 12px", borderRadius: 8, background: "#EF4444", color: "#fff", border: "none", fontWeight: 700 }}>Delete</button>
                        </div>
                    </div>
                </div>
            )}
            {/* Modal cảnh báo từ trùng */}
            {duplicateModal && (
                <div
                    style={{
                        position: "fixed",
                        inset: 0,
                        background: "rgba(0,0,0,.4)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        zIndex: 1000,
                    }}
                >
                    <div
                        style={{
                            background: "#fff",
                            borderRadius: 8,
                            width: 380,
                            maxWidth: "90%",
                            padding: 20,
                            textAlign: "center",
                        }}
                    >
                        <h3 style={{ marginTop: 0, color: "#ef4444" }}>Từ vựng đã tồn tại</h3>
                        <p style={{ color: "#374151" }}>
                            Từ này đã có trong danh sách, vui lòng nhập từ khác.
                        </p>
                        <button
                            onClick={() => setDuplicateModal(false)}
                            style={{
                                marginTop: 12,
                                padding: "8px 14px",
                                borderRadius: 6,
                                background: "#3b82f6",
                                color: "#fff",
                                border: "none",
                                cursor: "pointer",
                                fontWeight: 600,
                            }}
                        >
                            OK
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}
