import { useState } from "react"

export default function SkillsInput({ skills, setSkills }) {

    const [skill, setSkill] = useState("")
    const addSkill = () => {
        if (skill.trim() === "") return
        setSkills([...skills, skill])
        setSkill("")
    }

    const removeSkill = (index) => {
        const updated = skills.filter((_, i) => i !== index)
        setSkills(updated)
    }

    return (
        <div className="mb-4">
            <label className="block font-semibold mb-2">
                Skills
            </label>
            <div className="flex gap-2">
                <input
                    value={skill}
                    onChange={(e) => setSkill(e.target.value)}
                    className="border p-2 flex-1"
                />
                <button
                    onClick={addSkill}
                    className="bg-blue-500 text-white px-4"
                > Add
                </button>
            </div>
            <ul className="mt-3">
                {skills.map((s, index) => (
                    <li
                        key={index}
                        className="flex justify-between border p-2 mt-1"
                    >
                        {s}
                        <button
                            onClick={() => removeSkill(index)}
                            className="text-red-500"
                        >
                            Remove
                        </button>
                    </li>
                ))}
            </ul>
        </div>
    )
}
