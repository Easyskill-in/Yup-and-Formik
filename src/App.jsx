import { useFormik } from 'formik'
import React from 'react'
import * as yup from 'yup'

// Yup & Formik validation

const App = () => {

  const Schema = yup.object({
    username: yup
      .string()
      .required("Username is required")
      .min(3, "Username must be at least 3 characters")
      .max(15, "Username cannot exceed 15 characters")
      .trim()
      .matches(/^[A-Za-z]+$/, "Only letters are allowed"),

    email: yup
      .string()
      .required("Email is required")
      .email("Enter a valid email address")
      .lowercase(),

    password: yup
      .string()
      .required("Password is required")
      .min(6, "Password must be at least 6 characters")
      .max(20, "Password cannot exceed 20 characters")
      .matches(/[A-Z]/, "One uppercase letter is required")
      .matches(/[a-z]/, "One lowercase letter is required")
      .matches(/\d/, "At least one number is required")
      .matches(/[!@#$%^&*()-+]/, "One special character is required"),

    age: yup
      .number()
      .required("Age is required")
      .positive("Age must be positive")
      .integer("Age must be a whole number")
      .min(18, "You must be at least 18 years old"),

    phone: yup
      .string()
      .required("Phone number is required")
      .matches(/^[0-9]{10}$/, "Phone number must be 10 digits")
  })

  const formik = useFormik({
    initialValues: {
      username: "",
      email: "",
      password: ""
    },
    validationSchema: Schema,
    onSubmit: (values, { resetForm }) => {
      alert("Form submitted successfully!")
      console.log("My Values:", values)
      resetForm()
    }
  })

  console.log("Values:", formik.values)

  return (
    <div>
      <h1>
        Form Validation with Yup and Formik {formik.values.username}
      </h1>

      <form onSubmit={formik.handleSubmit}>
        <input
          type="text"
          placeholder="Enter your username"
          name="username"
          value={formik.values.username}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
        />

        {formik.touched.username && formik.errors.username && (
          <span style={{ color: "red" }}>
            {formik.errors.username}
          </span>
        )}

        <br /><br />

        <input
          type="email"
          placeholder="Enter your email"
          name="email"
          value={formik.values.email}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
        />

        <br />

        {formik.touched.email && formik.errors.email && (
          <span style={{ color: "red" }}>
            {formik.errors.email}
          </span>
        )}

        <br />

        <input
          type="password"
          placeholder="Enter your password"
          name="password"
          value={formik.values.password}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
        />

        <br />

        {formik.touched.password && formik.errors.password && (
          <span style={{ color: "red" }}>
            {formik.errors.password}
          </span>
        )}

        <br /><br />

        <button type="submit">Submit</button>
      </form>
    </div>
  )
}

export default App
