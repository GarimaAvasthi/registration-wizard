import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

/* ================= SCHEMA ================= */

const schema = z.object({
  email: z.string().email("Enter a valid email (must contain @)"),
  password: z.string().min(8, "Password must be at least 8 characters"),
  confirmPassword: z.string()
}).refine(data => data.password === data.confirmPassword, {
  message: "Passwords must match",
  path: ["confirmPassword"]
});

export default function Step2({ step, next, back, defaultValues }) {

  const [show, setShow] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isValid }
  } = useForm({
    resolver: zodResolver(schema),
    mode: "onChange",
    defaultValues
  });

  return (

    <form onSubmit={handleSubmit(next)}>

      {/* PROGRESS BAR */}
      <div className="progress-container">
        <div className="progress-text">
          Step {step} of 3
        </div>
        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{ width: `${(step / 3) * 100}%` }}
          />
        </div>
      </div>

      <h2>Account Details</h2>

      {/* EMAIL */}
      <div className="field">
        <input placeholder=" " {...register("email")} />
        <label>Email</label>
        {errors.email && (
          <p className="error">{errors.email.message}</p>
        )}
      </div>

      {/* PASSWORD */}
      <div className="field">
        <input
          type={show ? "text" : "password"}
          placeholder=" "
          {...register("password")}
        />
        <label>Password</label>

        <span className="eye" onClick={() => setShow(!show)}>
          {show ? "🙈" : "👁"}
        </span>

        {errors.password && (
          <p className="error">{errors.password.message}</p>
        )}
      </div>

      {/* CONFIRM PASSWORD */}
      <div className="field">
        <input
          type={show ? "text" : "password"}
          placeholder=" "
          {...register("confirmPassword")}
        />
        <label>Confirm Password</label>

        {errors.confirmPassword && (
          <p className="error">{errors.confirmPassword.message}</p>
        )}
      </div>

      <div className="btn-row">
        <button
          type="button"
          className="back-btn"
          onClick={back}
        >
          Back
        </button>

        <button disabled={!isValid}>
          Next
        </button>
      </div>

    </form>
  );
}