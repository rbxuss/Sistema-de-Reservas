import { useState } from "react";

export function useForm(initial = {}) {
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
  };

  const validate = (rules) => {
    const newErrors = {};
    for (const [field, rule] of Object.entries(rules)) {
      const val = values[field]?.trim();
      if (rule.required && !val) {
        newErrors[field] = rule.message || "Campo requerido";
      } else if (rule.minLength && val && val.length < rule.minLength) {
        newErrors[field] = `Mínimo ${rule.minLength} caracteres`;
      } else if (rule.pattern && val && !rule.pattern.test(val)) {
        newErrors[field] = rule.message || "Formato inválido";
      }
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const reset = () => {
    setValues(initial);
    setErrors({});
    setTouched({});
  };

  return { values, errors, touched, handleChange, handleBlur, validate, reset, setValues };
}
