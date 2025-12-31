export const loginUser = async ({ username, password }) => {
  // DummyJSON browser auth is unreliable → mock success
  if (username === "kminchelle" && password === "0lelplR") {
    return {
      id: 1,
      username: "kminchelle",
      token: "dummy-json-token-123456",
    };
  }

  throw new Error("Invalid credentials");
};

export const registerUser = async (data) => {
  return {
    id: Date.now(),
    ...data,
  };
};
