import React, { useState } from "react";

// รายการหนัง (list) ที่จะ render ออกมา
const movies = [
  { title: "Avatar", year: "2009", director: "James Cameron" },
  { title: "Inception", year: "2010", director: "Christopher Nolan" },
  { title: "Interstellar", year: "2014", director: "Christopher Nolan" },
  {
    title: "The Shawshank Redemption",
    year: "1994",
    director: "Frank Darabont",
  },
  { title: "Pulp Fiction", year: "1994", director: "Quentin Tarantino" },
  { title: "Parasite", year: "2019", director: "Bong Joon-ho" },
];

export default function App() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [selectedMovie, setSelectedMovie] = useState("");
  const [errors, setErrors] = useState({});

  const validateEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);

  const handleSubmit = (e) => {
    e.preventDefault();

    const formErrors = {};
    if (!name.trim()) formErrors.name = "กรุณากรอกชื่อ";
    if (!email.trim()) {
      formErrors.email = "กรุณากรอกอีเมล";
    } else if (!validateEmail(email)) {
      formErrors.email = "รูปแบบอีเมลไม่ถูกต้อง";
    }
    if (!selectedMovie) formErrors.movie = "กรุณาเลือกภาพยนตร์";

    setErrors(formErrors);

    if (Object.keys(formErrors).length === 0) {
      alert(
        `ส่งแบบฟอร์มสำเร็จ\nชื่อ: ${name}\nอีเมล: ${email}\nภาพยนตร์ที่เลือก: ${selectedMovie}`
      );
      setName("");
      setEmail("");
      setSelectedMovie("");
    }
  };

  const handleReset = () => {
    setName("");
    setEmail("");
    setSelectedMovie("");
    setErrors({});
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-start justify-center p-6">
      <div className="w-full max-w-2xl">
        <h1 className="text-4xl font-extrabold tracking-tight mb-8">
          แบบฟอร์มสำรวจความชอบภาพยนตร์
        </h1>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Name */}
          <div>
            <label htmlFor="name" className="block mb-2 font-semibold">
              ชื่อ:
            </label>
            <input
              id="name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className={`w-full rounded-xl border p-3 outline-none focus:ring-2 ${
                errors.name
                  ? "border-red-500 focus:ring-red-500"
                  : "border-gray-300 focus:ring-blue-500"
              }`}
              placeholder="กรอกชื่อของคุณ"
            />
            {errors.name && (
              <p className="mt-2 text-sm text-red-600">{errors.name}</p>
            )}
          </div>

          {/* Email */}
          <div>
            <label htmlFor="email" className="block mb-2 font-semibold">
              อีเมล:
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={`w-full rounded-xl border p-3 outline-none focus:ring-2 ${
                errors.email
                  ? "border-red-500 focus:ring-red-500"
                  : "border-gray-300 focus:ring-blue-500"
              }`}
              placeholder="name@example.com"
            />
            {errors.email && (
              <p className="mt-2 text-sm text-red-600">{errors.email}</p>
            )}
          </div>

          {/* Movie Selection (Rendering Lists) */}
          <div>
            <p className="block mb-2 font-semibold">เลือกภาพยนตร์ที่ชอบ:</p>
            <div className="space-y-2">
              {movies.map((movie) => (
                <label
                  key={movie.title}
                  className="flex items-center gap-2 cursor-pointer"
                >
                  <input
                    type="radio"
                    name="movie"
                    value={movie.title}
                    checked={selectedMovie === movie.title}
                    onChange={(e) => setSelectedMovie(e.target.value)}
                  />
                  <span>
                    {movie.title} ({movie.year}) — {movie.director}
                  </span>
                </label>
              ))}
            </div>
            {errors.movie && (
              <p className="mt-2 text-sm text-red-600">{errors.movie}</p>
            )}
          </div>

          {/* Submit */}
          <div className="flex flex-row gap-12">
            <button
              type="submit"
              className="rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              ส่งแบบฟอร์ม
            </button>

            <button
              type="button"
              onClick={handleReset}
              className="sm:w-40 rounded-lg border border-gray-300 bg-white text-gray-700 font-semibold py-3 hover:bg-gray-50 hover:border-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-300"
            >
              รีเซ็ต
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
