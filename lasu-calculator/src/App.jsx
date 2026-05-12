import { useState } from "react"

function App() {
  const [jamb, setJamb] = useState("")
  const [sitting, setSitting] = useState("one")
  const [grades, setGrades] = useState({
    eng: "",
    math: "",
    sub1: "",
    sub2: "",
    sub3: ""
  })
  const [result, setResult] = useState(null)

  const calc = () => {
    if (!jamb) return

    const jambScore = Number(jamb) * 0.15

    const map =
      sitting === "one"
        ? { A1: 8, B2: 7, B3: 6, C4: 5, C5: 4, C6: 3 }
        : { A1: 7.4, B2: 6.4, B3: 5.4, C4: 4.4, C5: 3.4, C6: 2.4 }

    const olevel =
      (map[grades.eng] || 0) +
      (map[grades.math] || 0) +
      (map[grades.sub1] || 0) +
      (map[grades.sub2] || 0) +
      (map[grades.sub3] || 0)

    const total = jambScore + olevel

    setResult(total.toFixed(2))
  }

  const handleGrade = (e) => {
    setGrades({ ...grades, [e.target.name]: e.target.value })
  }

  return (
    <div style={{
      minHeight: "100vh",
      display: "flex",
      justifyContent: "flex-start",
      background: "linear-gradient(to bottom right, #020617, #1e3a8a, #0f172a)",
      color: "white",
      fontFamily: "Arial",
      padding: "20px"
    }}>
      <h1 style={{color:"red", textAlign:"center"}}>
  NEW VERSION LIVE 🚀
</h1>
      {/* HERO SECTION */}
<div style={{ textAlign: "center", marginBottom: "20px" }}>
  <h1 style={{ fontSize: "26px", marginBottom: "6px" }}>
    LASU Admission Aggregate Checker (2026)
  </h1>

  <p style={{ fontSize: "13px", opacity: 0.9, marginBottom: "8px" }}>
    Instantly calculate your LASU admission score using official JAMB + O’Level grading system.
  </p>

  <p style={{ fontSize: "11px", opacity: 0.7 }}>
    Updated for 2026 admissions • Trusted by LASU aspirants
  </p>
</div>
      <div style={{
        width: "100%",
       maxWidth: "520px",
background: "rgba(255,255,255,0.10)",
padding: "24px",
borderRadius: "18px",
backdropFilter: "blur(12px)",
border: "1px solid rgba(255,255,255,0.12)"
      }}>

        <h2 style={{ textAlign: "center", marginBottom: "2px", fontSize: "18px" }}>
          LASU Aggregate Calculator
        </h2>

        <p style={{ textAlign: "center", fontSize: "12px", marginBottom: "20px" }}>
          Check your admission score instantly
        </p>

        {/* Sitting */}
        <div style={{ display: "flex", gap: "10px", marginBottom: "10px" }}>
          <button onClick={() => setSitting("one")} style={{ flex: 1 }}>
            1 Sitting
          </button>
          <button onClick={() => setSitting("two")} style={{ flex: 1 }}>
            2 Sittings
          </button>
        </div>

        {/* JAMB */}
        <input
          type="number"
          placeholder="JAMB Score"
          value={jamb}
          onChange={(e) => setJamb(e.target.value)}
          style={inputStyle}
        />

        {/* Grades */}
        {["eng", "math", "sub1", "sub2", "sub3"].map((sub, i) => (
          <select
            key={i}
            name={sub}
            onChange={handleGrade}
            style={inputStyle}
          >
            <option value="">Select Grade</option>
            <option>A1</option>
            <option>B2</option>
            <option>B3</option>
            <option>C4</option>
            <option>C5</option>
            <option>C6</option>
          </select>
        ))}

        {/* Button */}
        <button onClick={calc} style={{
          width: "100%",
          padding: "10px",
          marginTop: "10px",
          background: "#3b82f6",
          color: "white",
          border: "none",
          borderRadius: "8px"
        }}>
          Calculate
        </button>

        {/* Result */}
        {result && (
          <h3 style={{ textAlign: "center", marginTop: "15px" }}>
            Your Aggregate: {result}
          </h3>
        )}

      </div>
      {/* WHY THIS MATTERS */}
<div style={{ marginTop: "40px", maxWidth: "400px", textAlign: "left", marginLeft: "auto", marginRight: "auto" }}>
  <h2 style={{ fontSize: "16px", marginBottom: "10px" }}>
    Why This Calculator Matters
  </h2>

  <p style={{ fontSize: "13px", opacity: 0.9, lineHeight: "1.5" }}>
    LASU admission is highly competitive, and small differences in aggregate scores can determine your chances of getting admitted.
  </p>

  <p style={{ fontSize: "13px", opacity: 0.9, lineHeight: "1.5", marginTop: "10px" }}>
    This tool helps you clearly understand how your JAMB and O’Level results combine to form your final admission score, so you can estimate your chances early.
  </p>
</div>
{/* HOW IT WORKS */}
<div style={{ marginTop: "40px", maxWidth: "400px", textAlign: "left", marginLeft: "auto", marginRight: "auto" }}>
  <h2 style={{ fontSize: "16px", marginBottom: "10px" }}>
    How LASU Aggregate is Calculated
  </h2>

  <p style={{ fontSize: "13px", opacity: 0.9, lineHeight: "1.5" }}>
    LASU admission aggregate is calculated using a combination of your JAMB score and O’Level results.
  </p>

  <p style={{ fontSize: "13px", opacity: 0.9, lineHeight: "1.5", marginTop: "10px" }}>
    Your JAMB score is converted into a weighted value, while your O’Level grades are assigned point values. These are then added together to form your final admission score.
  </p>

  <p style={{ fontSize: "13px", opacity: 0.9, lineHeight: "1.5", marginTop: "10px" }}>
    This system helps LASU fairly compare applicants across different courses and competition levels.
  </p>
</div>
{/* ADMISSION TIPS */}
<div style={{ marginTop: "40px", maxWidth: "400px", textAlign: "left", marginLeft: "auto", marginRight: "auto" }}>
  <h2 style={{ fontSize: "16px", marginBottom: "10px" }}>
    Tips to Improve Your Admission Chances
  </h2>

  <p style={{ fontSize: "13px", opacity: 0.9, lineHeight: "1.5" }}>
    A higher JAMB score significantly increases your chances of gaining admission into competitive courses.
  </p>

  <p style={{ fontSize: "13px", opacity: 0.9, lineHeight: "1.5", marginTop: "10px" }}>
    Aim for strong O’Level grades, especially in core subjects like English and Mathematics, as they contribute heavily to your aggregate score.
  </p>

  <p style={{ fontSize: "13px", opacity: 0.9, lineHeight: "1.5", marginTop: "10px" }}>
    Always compare your score with previous cutoff trends to understand your admission probability.
  </p>
</div>
    </div>
  )
}

const inputStyle = {
  width: "100%",
  padding: "10px",
  marginTop: "8px",
  borderRadius: "6px",
  border: "none"
}

export default App