import { useForm } from "react-hook-form";
import { useAppDispatch, useAppSelector } from "../hooks/hooks";
import { registerUser } from "../slices/userSlice";
import { useNavigate } from "react-router-dom";
import { Navbar } from "../components/common";
import "../css/register.css";
import axiosClient from "../apis/axiosClient";

interface RegisterFormInputs {
    firstName: string;
    lastName: string;
    email: string;
    password: string;
    confirmPassword: string;
}

export default function RegisterPage() {
    const {
        register,
        handleSubmit,
        watch,
        setError,
        formState: { errors },
    } = useForm<RegisterFormInputs>();

    const dispatch = useAppDispatch();
    const navigate = useNavigate();
    const { loading, error } = useAppSelector((state) => state.user);

    const onSubmit = async (data: RegisterFormInputs) => {
        const { firstName, lastName, email, password } = data;
        // Kiểm tra email đã tồn tại chưa
        try {
            const check = await axiosClient.get("/users", { params: { email } });
            if (Array.isArray(check.data) && check.data.length > 0) {
                setError("email", { type: "manual", message: "Email đã tồn tại" });
                return;
            }
        } catch {
            setError("email", { type: "manual", message: "Không kiểm tra được email, thử lại" });
            return;
        }
        const resultAction = await dispatch(
            registerUser({ firstName, lastName, email, password })
        );
        if (registerUser.fulfilled.match(resultAction)) {
            navigate("/");
        }
    };

    return (
        <>
            <Navbar />
            <div className="container" style={{ marginTop: 80 }}>
                <form className="register" onSubmit={handleSubmit(onSubmit)}>
                    <h3>Register</h3>

                    <div className="info">
                        <label>First Name</label>
                        <input
                            type="text"
                            {...register("firstName", {
                                required: "Họ không được để trống",

                            })}
                        />
                        {errors.firstName && <p className="error">{errors.firstName.message}</p>}
                    </div>

                    <div className="info">
                        <label>Last Name</label>
                        <input
                            type="text"
                            {...register("lastName", {
                                required: "Tên không được để trống",

                            })}
                        />
                        {errors.lastName && <p className="error">{errors.lastName.message}</p>}
                    </div>

                    <div className="info">
                        <label>Email</label>
                        <input
                            type="email"
                            {...register("email", {
                                required: "Email không được để trống",
                                validate: (value) =>
                                    value.includes("@") && value.includes(".")
                                        ? true
                                        : "Email không đúng định dạng",
                            })}
                        />
                        {errors.email && <p className="error">{errors.email.message}</p>}
                    </div>

                    <div className="info">
                        <label>Password</label>
                        <input
                            type="password"
                            {...register("password", {
                                required: "Mật khẩu không được để trống",
                                // validate: (value) => {
                                //     const hasLetter = /[a-zA-Z]/.test(value)
                                //     const hasNumber = /[0-9]/.test(value)
                                //     if (!hasLetter || !hasNumber) {
                                //         return "Mật khẩu phải có chữ lẫn số"
                                //     }
                                //     true
                                // }
                                minLength: { value: 8, message: "Mật khẩu phải có ít nhất 8 ký tự" },
                            })}
                        />
                        {errors.password && <p className="error">{errors.password.message}</p>}
                    </div>
                    <div className="info">
                        <label>Confirm Password</label>
                        <input
                            type="password"
                            {...register("confirmPassword", {
                                required: "Vui lòng xác nhận mật khẩu",
                                validate: (value) =>
                                    value === watch("password") || "Mật khẩu xác nhận không khớp",
                            })}
                        />
                        {errors.confirmPassword && (
                            <p className="error">{errors.confirmPassword.message}</p>
                        )}
                    </div>
                    <button type="submit" disabled={loading}>
                        {loading ? "Đang đăng ký..." : "Đăng ký"}
                    </button>
                    {error && <p className="error">{error}</p>}
                </form>
            </div>
        </>
    );
}
