function validation(formData) {
  let errors = {};
  let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  let passwordPattern =
    /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
    if(!formData.username.trim()){
     errors.username = "please enter your name"
    }
  if (!formData.email.trim()) {
    errors.email = "email should not be empty";
  } else if (!emailPattern.test(formData.email)) {
    errors.email = "Email didn't match the pattern";
  }
  if (!formData.password.trim()) {
    errors.password = "Password should not be empty";
  } 
  else if (!passwordPattern.test(formData.password)) {
    errors.password = "Password must be at least 8 chars, include upper, lower, number & special char";
  }
  if (!formData.confirmPassword.trim()) {
    errors.confirmPassword = "Confirm Password should not be empty";
  } 
  else if (
    formData.confirmPassword === "" ||
    formData.confirmPassword !== formData.password) {
    errors.confirmPassword = "Password not matched";
  }
  return errors;
}
export default validation;
