import schema from "./validations/LoginValidation";
import "./App.css";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";

function App() {
  const {
    register,
    handleSubmit,
    formState: { errors, isDirty, isValid, isSubmitting },
    reset,
  } = useForm({
    resolver: yupResolver(schema),
    mode: "onChange",
  });
  const onSubmit = (data) => {
    console.log("form submited", data);
    reset({
      email: "",
      username: "",
      password: "",
      confirmPassword: "",
    });
  };
  return (
    <main className="bg-cyan-100 w-full flex justify-center items-center">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="bg-white rounded-lg p-4 items-center justify-center min-w-[400px] gap-3 flex min-h-[300px] flex-col"
      >
        <h1 className="text-[48px] font-semibold">Create Your Account</h1>
        <input
          type="text"
          placeholder="username"
          className="border-b w-full  p-3"
          {...register("username")}
        />
        {errors.username && (
        <p className="text-red-500">{errors.username.message}</p>
      )}
        <input
          type="text"
          placeholder="email"
          className="border-b w-full p-3"
          {...register("email")}
        />
        {errors.email && <p className="text-red-500">{errors.email.message}</p>}
        <input
          type="password"
          placeholder="password"
          className="border-b w-full p-3"
          {...register("password")}
        />
        {errors.password && (
        <p className="text-red-500">{errors.password.message}</p>
      )}
        <input
          type="password"
          placeholder="confirm password"
          className="border-b w-full p-3"
          {...register("confirmPassword")}
        />
        {errors.confirmPassword && (
        <p className="text-red-500">{errors.confirmPassword.message}</p>
      )}
        <button disabled={(!isDirty || !isValid || isSubmitting)} className=" active:opacity-70 text-white rounded-xl w-[200px] py-2 bg-emerald-500">
          Sign Up
        </button>
      </form>
    </main>
  );
}

export default App;
