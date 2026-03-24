import React from "react";

const BASE_URL = "http://localhost:4000/todos";

export const getTodosApi = async () => {
  const response = await fetch(`${BASE_URL}`);
  const result = await response.json();
  console.log(`GET: ${result}`);
  return result;
};
