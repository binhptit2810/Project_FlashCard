import { useForm } from "react-hook-form";
import { useAppDispatch, useAppSelector } from "../hooks/hooks";
import { loginUser } from "../slices/userSlice";
import { useNavigate } from "react-router-dom";
import { Navbar } from "../components/common";
import "../css/register.css";

interface LoginFormInputs {
    email: string;
    password: string;
}
export default function LoginPage() {
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<LoginFormInputs>();
    const dispatch = useAppDispatch();
    const navigate = useNavigate();
    const { loading, error } = useAppSelector((state) => state.user);

    const onSubmit = async (data: LoginFormInputs) => {
        const resultAction = await dispatch(loginUser(data))
        if (loginUser.fulfilled.match(resultAction)) {
            navigate("/categories");
        }
    };
    return (
        <>
            <Navbar />
            <div className="container login" style={{ marginTop: 80 }}>
                <form className="register" onSubmit={handleSubmit(onSubmit)}>
                    <h3>Đăng nhập</h3>

                    <div className="info">
                        <label>Email</label>
                        <input
                            type="email"
                            {...register("email", {
                                required: "Email không được để trống",
                            })}
                        />
                        {errors.email && <p className="error">{errors.email.message}</p>}
                    </div>

                    <div className="info">
                        <label>Mật khẩu</label>
                        <input
                            type="password"
                            {...register("password", {
                                required: "Mật khẩu không được để trống",
                            })}
                        />
                        {errors.password && <p className="error">{errors.password.message}</p>}
                    </div>

                    <button type="submit" disabled={loading}>
                        {loading ? "Đang đăng nhập..." : "Đăng nhập"}
                    </button>
                    {error && <p className="error">{error}</p>}
                </form>
            </div>
        </>
    );
}
