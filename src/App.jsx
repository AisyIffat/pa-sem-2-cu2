import React, { useState, useEffect } from "react";
/*
  INSTRUCTION:
  - import fetchCourses, fetchCategories, fetchDifficulties, fetchPrices functions from the utils/api.js file
*/
import {
  fetchCourses,
  fetchCategories,
  fetchDifficulties,
  fetchPrices,
} from "./utils/api";

function App() {
  /*
  INSTRUCTIONS:
  - use useState to store the data for the courses, categories, difficulties, and prices
  - use useState to store the data for the category, difficulty, price, search, and sort
  */
  const [courses, setCourses] = useState([]);
  const [categories, setCategories] = useState([]);
  const [difficulties, setDifficulties] = useState([]);
  const [prices, setPrices] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [difficulty, setDifficulty] = useState("all");
  const [price, setPrice] = useState("all");
  const [sort, setSort] = useState("");

  /*
  INSTRUCTIONS:
  - use useEffect to fetch the data for the courses using the fetchCourses function
  - use useEffect to fetch the data for the categories using the fetchCategories function
  - use useEffect to fetch the data for the difficulties using the fetchDifficulties function
  - use useEffect to fetch the data for the prices using the fetchPrices function
  */
  useEffect(() => {
    fetchCourses(search, category, difficulty, price, sort).then((data) => {
      setCourses(data);
    });
  }, [search, category, difficulty, price, sort]);

  useEffect(() => {
    fetchCategories().then((data) => {
      setCategories(data);
    });
  }, []);

  useEffect(() => {
    fetchDifficulties().then((data) => {
      setDifficulties(data);
    });
  }, []);

  useEffect(() => {
    fetchPrices().then((data) => {
      setPrices(data);
    });
  }, []);

  return (
    <div className="app">
      <h1>Top 20 Programming Courses</h1>
      {/*
      INSTRUCTIONS:
      - Add a search input for searching by title
      - Add a selector for filtering by category
      - Add a selector for filtering by difficulty
      - Add a selector for filtering by price
      - Add a selector for sorting
      */}
      <div className="filters">
        <input
          type="search"
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
          }}
        />
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="all">All Categories</option>
          {categories.map((category) => (
            <option value={category}>{category}</option>
          ))}
        </select>
        <select
          value={difficulty}
          onChange={(e) => setDifficulty(e.target.value)}
        >
          <option value="all">All Difficulties</option>
          {difficulties.map((difficulty) => (
            <option value={difficulty}>{difficulty}</option>
          ))}
        </select>
        <select value={price} onChange={(e) => setPrice(e.target.value)}>
          <option value="all">All Prices</option>
          {prices.map((price) => (
            <option value={price}>{price}</option>
          ))}
        </select>
        <select value={sort} onChange={(e) => setSort(e.target.value)}>
          <option value="">No Sorting</option>
          <option value="title">Sort by Title</option>
          <option value="difficulty">Sort by Difficulty</option>
        </select>
      </div>
      {/*
      INSTRUCTIONS:
      - Display the courses in the following card format:
        - 3 columns in a row for desktop
        - 2 columns in a row for tablet
        - 1 column in a row for mobile
      - For each course, display the following information in the card:
        - Course category
        - Course title
        - Course difficulty
        - Course price
      - If no courses are found, display a message saying "No courses found"
      */}
      <div className="card-container">
        {courses.length > 0 ? (
          courses.map((course) => (
            <div className="card">
              <h2>{course.title}</h2>
              <div className="card-div">
                <p>Difficulty: {course.difficulty}</p>
                <p>Price: {course.price}</p>
              </div>
            </div>
          ))
        ) : (
          <h2>No courses found</h2>
        )}
      </div>
    </div>
  );
}

export default App;
