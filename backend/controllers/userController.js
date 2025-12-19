import * as UserModel from "../models/userModel.js";

// GET all users
export const getAllUsers = async (req, res) => {
  try {
    const users = await UserModel.getUsers();
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// GET user by ID
export const getUser = async (req, res) => {
  try {
    const user = await UserModel.getUserById(req.params.id);
    if (!user) return res.status(404).json({ message: "User not found" });
    res.json(user);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// CREATE user
export const createNewUser = async (req, res) => {
  try {
    const result = await UserModel.createUser(req.body);
    res.status(201).json({ message: "User created", userId: result.insertId });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// UPDATE user
export const updateExistingUser = async (req, res) => {
  try {
    const result = await UserModel.updateUser(req.params.id, req.body);
    if (result.affectedRows === 0) return res.status(404).json({ message: "User not found" });
    res.json({ message: "User updated" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// DELETE user
export const deleteExistingUser = async (req, res) => {
  try {
    const result = await UserModel.deleteUser(req.params.id);
    if (result.affectedRows === 0) return res.status(404).json({ message: "User not found" });
    res.json({ message: "User deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


// User login
export const loginUser = async (req, res) => {
  try {
    const { username, password } = req.body;

    const users = await UserModel.getUsers();
    const user = users.find(
      (u) => u.user_username === username && u.user_password === password
    );

    if (!user) return res.status(401).json({ message: "Invalid credentials" });

    res.json({ user, token: "dummy-token" }); // no real JWT for now
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
