export default function PasswordStrength({password}) {
  const getStrength = ()=>{
    if(password.length >10) return "strong"
    if(password>6) return "medium"
    if(password.length>0) return "Weak"
    return ""
  }
  const strength = getStrength()
    return (
    <div className="text-sm mt-1">
        {strength === "Weak" && (
            <p className="text-red-500">Weak password</p>
        )}
        {strength === "medium" && (
            <p className="text-red-500">medium password</p>
        )}
        {strength === "strong" && (
            <p className="text-red-500">Strong password</p>
        )}
        
    </div>
  )
}
