import { useState } from "react"
import { checkEmail } from "../Services/api"
import InputField from "../components/InputField"
import PasswordStrength from "../components/PasswordStrength"
import SkillsInput from "../components/SkillInput"

export default function Register() {

    const [form, setForm] = useState({
        name: "",
        email: "",
        password: "",
        confirmPassword: ""
    })

    const [errors, setErrors] = useState({})
    const [skills, setSkills] = useState([])
    const [emailExists, setEmailExists] = useState(false)
    const [success, setSuccess] = useState(false)

    const handleChange = async (e) => {
        const { name, value } = e.target
        setForm({ ...form, [name]: value })
        validateField(name, value)
        if (name === "email") {
            const exists = await checkEmail(value)
            setEmailExists(exists)
        }
    }

    const validateField = (name, value) => {
        let error = ""
        if (name === "name" && value.length < 3)
            error = "Name must be 3 characters"
        if (name === "email" && !value.includes("@"))
            error = "Invalid email"
        if (name === "password" && value.length < 6)
            error = "Password must be 6 characters"
        if (name === "confirmPassword" && value !== form.password)
            error = "Passwords not match"
        setErrors({ ...errors, [name]: error })
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        if (Object.values(errors).every(x => x === "") && !emailExists) {
            setSuccess(true)
        }
    }
    return (
        <div className="max-w-lg mx-auto p-6 shadow mt-10">
            <h2 className="text-2xl font-bold mb-4">
                Registration Form
            </h2>
            <form onSubmit={handleSubmit}>
                <InputField
                    label="Name"
                    name="name"
                    type="text"
                    value={form.name}
                    onChange={handleChange}
                    error={errors.name}
                />
                <InputField
                    label="Email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    error={errors.email}
                />
                {emailExists && (
                    <p className="text-red-500 text-sm">
                        Email already exists
                    </p>
                )}
                <InputField
                    label="Password"
                    name="password"
                    type="password"
                    value={form.password}
                    onChange={handleChange}
                    error={errors.password}
                />
                <PasswordStrength password={form.password} />
                <InputField
                    label="Confirm Password"
                    name="confirmPassword"
                    type="password"
                    value={form.confirmPassword}
                    onChange={handleChange}
                    error={errors.confirmPassword}
                />
                <SkillsInput skills={skills} setSkills={setSkills} />
                <button
                    className="bg-green-500 text-white px-6 py-2 rounded"
                >
                    Register
                </button>
            </form>
            {success && (
                <p className="text-green-600 mt-4">
                    Registration Successful
                </p>
            )}
        </div>
    )
}
