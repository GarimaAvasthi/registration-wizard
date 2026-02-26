import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

/* ================= SCHEMA ================= */

const schema = z.object({
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  dob: z.string().min(1, "Date of birth is required")
});

export default function Step1({ step, next, defaultValues }) {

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

      <h2>Your Personal Information</h2>

      {/* FIRST NAME */}
      <div className="field">
        <input placeholder=" " {...register("firstName")} />
        <label>First Name</label>
        {errors.firstName && (
          <p className="error">{errors.firstName.message}</p>
        )}
      </div>

      {/* LAST NAME */}
      <div className="field">
        <input placeholder=" " {...register("lastName")} />
        <label>Last Name</label>
        {errors.lastName && (
          <p className="error">{errors.lastName.message}</p>
        )}
      </div>

      {/* DATE OF BIRTH */}
      <div className="field">
        <input type="date" {...register("dob")} />
        <label>Date of Birth</label>
        {errors.dob && (
          <p className="error">{errors.dob.message}</p>
        )}
      </div>

      <div className="btn-row">
        <button disabled={!isValid}>
          Next
        </button>
      </div>

    </form>
  );
}