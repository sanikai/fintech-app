import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";


function Profile() {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    age: "",
    college: "",
    year: "",
    monthly_income: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post(
        "http://127.0.0.1:8000/users",
        {
          ...formData,
          age: Number(formData.age),
          monthly_income: Number(formData.monthly_income)
        }
      );

      alert("Profile Saved Successfully!");
      console.log(response.data);

      // Save logged in user
      localStorage.setItem(
        "currentUser",
        JSON.stringify(response.data)
      );
      // Redirect to Income Page
      navigate(`/income`);

      // Clear form
      setFormData({
        name: "",
        email: "",
        age: "",
        college: "",
        year: "",
        monthly_income: ""
      });

    } catch (error) {
      console.log(error.response);
      console.log(error.response?.data);

      alert(
        error.response?.data?.detail
          ? JSON.stringify(error.response.data.detail)
          : "Error saving profile"
      );
    }
  };

  return (
    <div className="max-w-lg mx-auto mt-10 p-6 shadow-lg rounded-lg">

      <h1 className="text-3xl font-bold mb-6">
        User Profile
      </h1>

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          name="name"
          placeholder="Name"
          value={formData.name}
          onChange={handleChange}
          required
          className="border p-2 w-full mb-3"
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          required
          className="border p-2 w-full mb-3"
        />

        <input
          type="number"
          name="age"
          placeholder="Age"
          value={formData.age}
          onChange={handleChange}
          required
          className="border p-2 w-full mb-3"
        />

        <input
          type="text"
          name="college"
          placeholder="College"
          value={formData.college}
          onChange={handleChange}
          required
          className="border p-2 w-full mb-3"
        />

        <input
          type="text"
          name="year"
          placeholder="Year"
          value={formData.year}
          onChange={handleChange}
          required
          className="border p-2 w-full mb-3"
        />

        <input
          type="number"
          name="monthly_income"
          placeholder="Monthly Income"
          value={formData.monthly_income}
          onChange={handleChange}
          required
          className="border p-2 w-full mb-3"
        />

        {/* <button
          type="submit"
          className="bg-blue-500 text-white px-4 py-2 rounded"
        >
          Save Profile
        </button> */}

        <div className="flex gap-4 mt-4">

          <button
            type="submit"
            className="flex-1 bg-blue-500 hover:bg-blue-600 text-white py-2 rounded"
          >
            Create Profile
          </button>

          <button
            type="button"
            onClick={() => navigate("/login")}
            className="flex-1 bg-gray-700 hover:bg-gray-800 text-white py-2 rounded"
          >
            Existing User
          </button>

        </div>

      </form>

    </div>
  );
}

export default Profile;