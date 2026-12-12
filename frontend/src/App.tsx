
import { useState, type FormEvent } from 'react'
import './App.css'

// Define the structure of our insurance input
interface InsuranceInput {
  age: number
  sex: string
  bmi: number
  children: number
  smoker: string
  Claim_Amount: number
  past_consultations: number
  num_of_steps: number
  Hospital_expenditure: number
  NUmber_of_past_hospitalizations: number
  Anual_Salary: number
  region: string
}

// Initial form values
const initialForm: InsuranceInput = {
  age: 40,
  sex: 'male',
  bmi: 32.3,
  children: 2,
  smoker: 'no',
  Claim_Amount: 39980.35771,
  past_consultations: 15,
  num_of_steps: 887615,
  Hospital_expenditure: 2504109.173,
  NUmber_of_past_hospitalizations: 1,
  Anual_Salary: 109438105,
  region: 'northwest',
}

function App() {
  const [formData, setFormData] =
    useState<InsuranceInput>(initialForm)

  const [prediction, setPrediction] =
    useState<number | null>(null)

  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  // Handle input changes
  const handleChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = event.target

    const numericFields = [
      'age',
      'bmi',
      'children',
      'Claim_Amount',
      'past_consultations',
      'num_of_steps',
      'Hospital_expenditure',
      'NUmber_of_past_hospitalizations',
      'Anual_Salary',
    ]

    setFormData((previous) => ({
      ...previous,
      [name]: numericFields.includes(name)
        ? Number(value)
        : value,
    }))
  }

  // Send form data to FastAPI
  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    setLoading(true)
    setError(null)
    setPrediction(null)

    try {
      const response = await fetch(
        'http://127.0.0.1:8000/predict',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(formData),
        }
      )

      const result: unknown = await response.json()

      if (!response.ok) {
        const message =
          typeof result === 'object' &&
          result !== null &&
          'detail' in result
            ? JSON.stringify(result.detail)
            : 'Something went wrong.'

        throw new Error(message)
      }

      if (
        typeof result !== 'object' ||
        result === null ||
        !('prediction' in result) ||
        typeof result.prediction !== 'number'
      ) {
        throw new Error('Invalid response from server.')
      }

      setPrediction(result.prediction)
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Unable to connect to the server.'
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="container">
      <header className="header">
        <h1>Insurance Predictor</h1>
        <p>
          Predict your estimated insurance charges
          using Machine Learning.
        </p>
      </header>

      <form onSubmit={handleSubmit} className="form">

        <h2>Personal Information</h2>

        <div className="form-grid">

          <div className="field">
            <label>Age</label>
            <input
              type="number"
              name="age"
              min="18"
              max="64"
              value={formData.age}
              onChange={handleChange}
              required
            />
          </div>

          <div className="field">
            <label>Gender</label>
            <select
              name="sex"
              value={formData.sex}
              onChange={handleChange}
            >
              <option value="male">Male</option>
              <option value="female">Female</option>
            </select>
          </div>

          <div className="field">
            <label>BMI</label>
            <input
              type="number"
              name="bmi"
              min="16.815"
              max="46.75"
              step="any"
              value={formData.bmi}
              onChange={handleChange}
              required
            />
          </div>

          <div className="field">
            <label>Children</label>
            <input
              type="number"
              name="children"
              min="0"
              max="5"
              value={formData.children}
              onChange={handleChange}
              required
            />
          </div>

          <div className="field">
            <label>Smoker</label>
            <select
              name="smoker"
              value={formData.smoker}
              onChange={handleChange}
            >
              <option value="no">No</option>
              <option value="yes">Yes</option>
            </select>
          </div>

          <div className="field">
            <label>Region</label>
            <select
              name="region"
              value={formData.region}
              onChange={handleChange}
            >
              <option value="northeast">Northeast</option>
              <option value="northwest">Northwest</option>
              <option value="southeast">Southeast</option>
              <option value="southwest">Southwest</option>
            </select>
          </div>

        </div>

        <h2>Medical & Financial Information</h2>

        <div className="form-grid">

          <div className="field">
            <label>Claim Amount</label>
            <input
              type="number"
              name="Claim_Amount"
              min="3768.603"
              max="60712.92534"
              step="any"
              value={formData.Claim_Amount}
              onChange={handleChange}
              required
            />
          </div>

          <div className="field">
            <label>Past Consultations</label>
            <input
              type="number"
              name="past_consultations"
              min="2"
              max="27"
              value={formData.past_consultations}
              onChange={handleChange}
              required
            />
          </div>

          <div className="field">
            <label>Number of Steps</label>
            <input
              type="number"
              name="num_of_steps"
              min="769255"
              max="994419"
              value={formData.num_of_steps}
              onChange={handleChange}
              required
            />
          </div>

          <div className="field">
            <label>Hospital Expenditure</label>
            <input
              type="number"
              name="Hospital_expenditure"
              min="57647.09"
              max="15841790"
              step="any"
              value={formData.Hospital_expenditure}
              onChange={handleChange}
              required
            />
          </div>

          <div className="field">
            <label>Past Hospitalizations</label>
            <input
              type="number"
              name="NUmber_of_past_hospitalizations"
              min="1"
              max="1"
              value={formData.NUmber_of_past_hospitalizations}
              onChange={handleChange}
              required
            />
          </div>

          <div className="field">
            <label>Annual Salary</label>
            <input
              type="number"
              name="Anual_Salary"
              min="10036200"
              max="381289500"
              value={formData.Anual_Salary}
              onChange={handleChange}
              required
            />
          </div>

        </div>

        <button type="submit" disabled={loading}>
          {loading ? 'Predicting...' : 'Predict Insurance'}
        </button>

        {prediction !== null && (
          <div className="success">
            <h3>Prediction Result</h3>
            <p>Estimated Insurance Charges</p>
            <strong>
              {prediction.toLocaleString('en-IN', {
                style: 'currency',
                currency: 'INR',
                maximumFractionDigits: 2,
              })}
            </strong>
          </div>
        )}

        {error && (
          <div className="error">
            <strong>Prediction Error</strong>
            <p>{error}</p>
          </div>
        )}

      </form>
    </main>
  )
}

export default App
