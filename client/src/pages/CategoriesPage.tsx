import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../hooks/hooks";
import {
  fetchCategories,
  setSearch,
  createCategory,
  updateCategory,
  deleteCategory,
  type Category,
} from "../slices/categoriesSlice";
import { logout } from "../slices/userSlice";

export default function CategoriesPage() {
  const dispatch = useAppDispatch();
  const { items, loading, total, limit, search } = useAppSelector(
    (s) => s.categories
  );
  const navigate = useNavigate();

  // Các state điều khiển modal thêm / sửa / xóa
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState<null | Category>(null);
  const [isDeleteOpen, setIsDeleteOpen] = useState<null | Category>(null);

  // Dữ liệu form nhập tên & mô tả danh mục
  const [form, setForm] = useState<Category>({ name: "", description: "" });

  // Từ khóa tìm kiếm tạm thời (debounce)
  const [searchText, setSearchText] = useState(search);

  // Lấy dữ liệu danh mục từ API khi trang load hoặc search thay đổi
  useEffect(() => {
    dispatch(fetchCategories({ search }));
  }, [dispatch, search]);

  useEffect(() => {
    const timer = setTimeout(() => {
      dispatch(setSearch(searchText));
    }, 300);
    return () => clearTimeout(timer);
  }, [dispatch, searchText]);

  // Hàm thêm danh mục mới

  const submitAdd = async () => {
    if (!form.name.trim()) return;
    await dispatch(
      createCategory({
        name: form.name.trim(),
        description: form.description?.trim() || "",
      })
    );
    setIsAddOpen(false);
    setForm({ name: "", description: "" });
  }
  // Hàm chỉnh sửa danh mục

  const submitEdit = async () => {
    if (!isEditOpen) return;
    await dispatch(
      updateCategory({
        id: isEditOpen.id,
        name: form.name.trim(),
        description: form.description?.trim() || "",
      })
    );
    setIsEditOpen(null);
  };

  // Hàm xác nhận xóa danh mục

  const confirmDelete = async () => {
    if (!isDeleteOpen?.id) return;
    await dispatch(deleteCategory(isDeleteOpen.id));
    setIsDeleteOpen(null)
  };

  // Giao diện chính

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#f3f4f6",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Thanh Navbar cố định trên đầu */}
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
          {/* Logo + menu điều hướng */}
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
              {/* Các đường dẫn trang */}
              <Link
                to="/dashboard"
                style={{ color: "#6b7280", textDecoration: "none" }}
              >
                Dashboard
              </Link>
              <Link
                to="/categories"
                style={{
                  color: "#3B82F6",
                  fontWeight: 800,
                  textDecoration: "none",
                }}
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

          {/* Nút Logout */}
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

      {/* Phần thân trang */}
      <div
        style={{
          maxWidth: 1100,
          margin: "92px auto 24px",
          padding: 16,
          width: "100%",
          flex: 1,
        }}
      >
        <div
          style={{
            background: "#fff",
            borderRadius: 8,
            boxShadow: "rgba(15, 23, 42, 0.06) 0px 6px 18px",
            padding: 16,
          }}
        >
          {/* Tiêu đề + nút thêm mới */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: 16,
            }}
          >
            <h2
              style={{
                margin: 0,
                fontSize: 22,
                color: "#111827",
                fontWeight: 700,
              }}
            >
              Vocabulary Categories
            </h2>
            <button
              onClick={() => {
                setForm({ name: "", description: "" });
                setIsAddOpen(true);
              }}
              style={{
                background: "#36a852",
                color: "#fff",
                border: "none",
                padding: "10px 16px",
                borderRadius: 8,
                cursor: "pointer",
                fontWeight: 600,
                boxShadow: "rgba(0,0,0,0.12) 0px 2px 6px",
              }}
            >
              Add New Category
            </button>
          </div>

          {/* Ô tìm kiếm danh mục */}
          <input
            placeholder="Search categories..."
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            style={{
              width: "97%",
              padding: "12px 14px",
              borderRadius: 8,
              border: "1px solid #e5e7eb",
              marginBottom: 14,
              background: "#ffffff",
              boxShadow: "inset 0 1px 2px rgba(0,0,0,.03)",
            }}
          />

          {/* Bảng danh mục */}
          <div style={{ overflowX: "auto" }}>
            <table
              style={{
                width: "100%",
                borderCollapse: "separate",
                borderSpacing: 0,
              }}
            >
              <thead>
                <tr
                  style={{
                    background: "#f3f4f6",
                    color: "#6b7280",
                    boxShadow: "rgba(15, 23, 42, 0.06) 0px 2px 6px",
                  }}
                >
                  <th
                    style={{
                      textAlign: "left",
                      padding: 12,
                      fontWeight: 700,
                      fontSize: 12,
                      borderTopLeftRadius: 8,
                    }}
                  >
                    NAME
                  </th>
                  <th
                    style={{
                      textAlign: "left",
                      padding: 12,
                      fontWeight: 700,
                      fontSize: 12,
                    }}
                  >
                    DESCRIPTION
                  </th>
                  <th
                    style={{
                      textAlign: "right",
                      padding: 12,
                      fontWeight: 700,
                      fontSize: 12,
                      borderTopRightRadius: 8,
                    }}
                  >
                    ACTIONS
                  </th>
                </tr>
              </thead>

              {/* Hiển thị danh sách hoặc thông báo trống */}
              <tbody>
                {loading ? (
                  <tr>
                    <td colSpan={3} style={{ padding: 12 }}>
                      Đang tải...
                    </td>
                  </tr>
                ) : items.length === 0 ? (
                  <tr>
                    <td colSpan={3} style={{ padding: 12 }}>
                      Không có dữ liệu
                    </td>
                  </tr>
                ) : (
                  items.map((c) => (
                    <tr
                      key={c.id}
                      style={{
                        borderTop: "1px solid #e5e7eb",
                        background: "#ffffff",
                      }}
                    >
                      <td style={{ padding: 12 }}>{c.name}</td>
                      <td style={{ padding: 12, color: "#6b7280" }}>
                        {c.description}
                      </td>
                      <td style={{ padding: 12, textAlign: "right" }}>
                        {/* Nút chỉnh sửa */}
                        <button
                          onClick={() => {
                            setIsEditOpen(c);
                            setForm({
                              name: c.name,
                              description: c.description,
                            });
                          }}
                          style={{
                            marginRight: 8,
                            padding: "4px 6px",
                            borderRadius: 4,
                            border: "none",
                            background: "transparent",
                            color: "#2563eb",
                            cursor: "pointer",
                            fontWeight: 600,
                          }}
                        >
                          Edit
                        </button>
                        {/* Nút xóa */}
                        <button
                          onClick={() => setIsDeleteOpen(c)}
                          style={{
                            padding: "4px 6px",
                            borderRadius: 4,
                            border: "none",
                            background: "transparent",
                            color: "#ef4444",
                            cursor: "pointer",
                            fontWeight: 600,
                          }}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* Thanh điều hướng trang*/}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginTop: 12,
            }}
          >
            <div style={{ color: "#64748b" }}>
              Hiển thị {items.length} / {total}
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <button
                style={{
                  padding: "6px 10px",
                  borderRadius: 6,
                  border: "1px solid #e2e8f0",
                  background: "#fff",
                  opacity: 0.5,
                }}
              >
                Prev
              </button>
              <span>1/1</span>
              <button
                style={{
                  padding: "6px 10px",
                  borderRadius: 6,
                  border: "1px solid #e2e8f0",
                  background: "#fff",
                  opacity: 0.5,
                }}
              >
                Next
              </button>
              <select
                value={limit}
                disabled
                style={{
                  padding: "6px 10px",
                  borderRadius: 6,
                  border: "1px solid #e2e8f0",
                  opacity: 0.5,
                }}
              >
                <option value={10}>10</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Footer cuối trang */}
      <div
        style={{
          textAlign: "center",
          padding: 16,
          color: "#9ca3af",
          marginTop: "auto",
          borderTop: "1px solid #e5e7eb",
          background: "#ffffff",
        }}
      >
        © 2024 VocabApp. All rights reserved.
      </div>

      {/* Modal thêm mới danh mục */}
      {isAddOpen && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,.4)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              background: "#fff",
              borderRadius: 8,
              width: 420,
              maxWidth: "90%",
              padding: 16,
            }}
          >
            <h3 style={{ marginTop: 0 }}>Add New Category</h3>
            <div style={{ display: "grid", gap: 8 }}>
              <input
                placeholder="Category Name"
                value={form.name}
                onChange={(e) =>
                  setForm((f) => ({ ...f, name: e.target.value }))
                }
                style={{
                  padding: "10px 12px",
                  borderRadius: 6,
                  border: "1px solid #e2e8f0",
                }}
              />
              <textarea
                placeholder="Description"
                value={form.description}
                onChange={(e) =>
                  setForm((f) => ({ ...f, description: e.target.value }))
                }
                style={{
                  padding: "10px 12px",
                  borderRadius: 6,
                  border: "1px solid #e2e8f0",
                  minHeight: 100,
                }}
              />
            </div>
            <div
              style={{
                display: "flex",
                justifyContent: "flex-end",
                marginTop: 12,
                gap: 8,
              }}
            >
              <button
                onClick={() => setIsAddOpen(false)}
                style={{
                  padding: "8px 12px",
                  borderRadius: 6,
                  border: "1px solid #e2e8f0",
                }}
              >
                Cancel
              </button>
              <button
                onClick={submitAdd}
                style={{
                  padding: "8px 12px",
                  borderRadius: 6,
                  background: "#22c55e",
                  color: "#fff",
                  border: "none",
                }}
              >
                Add New
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal chỉnh sửa danh mục */}
      {isEditOpen && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,.4)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              background: "#fff",
              borderRadius: 8,
              width: 420,
              maxWidth: "90%",
              padding: 16,
            }}
          >
            <h3 style={{ marginTop: 0 }}>Edit Category</h3>
            <div style={{ display: "grid", gap: 8 }}>
              <label>Name</label>
              <input
                placeholder="Tên danh mục"
                value={form.name}
                onChange={(e) =>
                  setForm((f) => ({ ...f, name: e.target.value }))
                }
                style={{
                  padding: "10px 12px",
                  borderRadius: 6,
                  border: "1px solid #e2e8f0",
                }}
              />
              <label>Desscription</label>
              <textarea
                placeholder="Mô tả"
                value={form.description}
                onChange={(e) =>
                  setForm((f) => ({ ...f, description: e.target.value }))
                }
                style={{
                  padding: "10px 12px",
                  borderRadius: 6,
                  border: "1px solid #e2e8f0",
                  minHeight: 100,
                }}
              />
            </div>
            <div
              style={{
                display: "flex",
                justifyContent: "flex-end",
                marginTop: 12,
                gap: 8,
              }}
            >
              <button
                onClick={() => setIsEditOpen(null)}
                style={{
                  padding: "8px 12px",
                  borderRadius: 6,
                  border: "1px solid #e2e8f0",
                }}
              >
                Cancel
              </button>
              <button
                onClick={submitEdit}
                style={{
                  padding: "8px 12px",
                  borderRadius: 6,
                  background: "#0ea5e9",
                  color: "#fff",
                  border: "none",
                }}
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal xác nhận xóa */}
      {isDeleteOpen && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,.4)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              background: "#fff",
              borderRadius: 8,
              width: 380,
              maxWidth: "90%",
              padding: 16,
            }}
          >
            <h3 style={{ marginTop: 0 }}>Delete Category</h3>
            <p>Are you sure you want to delete this category ?</p>
            <div
              style={{
                display: "flex",
                justifyContent: "flex-end",
                marginTop: 12,
                gap: 8,
              }}
            >
              <button
                onClick={() => setIsDeleteOpen(null)}
                style={{
                  padding: "8px 12px",
                  borderRadius: 6,
                  border: "1px solid #e2e8f0",
                }}
              >
                Cancel
              </button>
              <button
                onClick={confirmDelete}
                style={{
                  padding: "8px 12px",
                  borderRadius: 6,
                  background: "#ef4444",
                  color: "#fff",
                  border: "none",
                }}
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
