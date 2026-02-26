export default function Step3({ step, data, back, submit }) {

  return (

    <div>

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

      <h2>Review & Submit</h2>

      <div className="review-box">

        <div className="review-row">
          <span>First Name</span>
          <strong>{data.firstName}</strong>
        </div>

        <div className="review-row">
          <span>Last Name</span>
          <strong>{data.lastName}</strong>
        </div>

        <div className="review-row">
          <span>Date of Birth</span>
          <strong>{data.dob}</strong>
        </div>

        <div className="review-row">
          <span>Email</span>
          <strong>{data.email}</strong>
        </div>

      </div>

      <div className="btn-row">
        <button className="back-btn" onClick={back}>
          Back
        </button>

        <button onClick={() => submit({})}>
          Submit
        </button>
      </div>

    </div>
  );
}