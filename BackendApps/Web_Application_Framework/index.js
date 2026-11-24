// Register a new user
app.post("/register", (req, res) => {
  const user = req.body;
  const existingUser = users.find((u) => u.username === user.username);
  if (existingUser) {
    return res.status(400).json({ message: "User already exists" });
  }
  users.push(user);
  res.status(201).json({ message: "User registered successfully" });
});

// Login a user
app.post("/login", (req, res) => {
  const { username, password } = req.body;
  const user = users.find(
    (u) => u.username === username && u.password === password,
  );
  if (!user) {
    return res.status(401).json({ message: "Invalid username or password" });
  }
  res.status(200).json({ message: "User logged in successfully" });
});

// Add a new friend
app.post("/friends", (req, res) => {
  const friend = req.body;
  friends.push(friend);
  res.status(201).json({ message: "Friend added successfully" });
});

// Update a friend
app.put("/friends/:email", (req, res) => {
  const { email } = req.params;
  const friend = friends.find((f) => f.email === email);
  if (!friend) {
    return res.status(404).json({ message: "Friend not found" });
  }
  Object.assign(friend, req.body);
  res.status(200).json({ message: "Friend updated successfully" });
});

// Delete a friend
app.delete("/friends/:email", (req, res) => {
  const { email } = req.params;
  const friend = friends.find((f) => f.email === email);
  if (!friend) {
    return res.status(404).json({ message: "Friend not found" });
  }
  friends = friends.filter((f) => f.email !== email);
  res.status(200).json({ message: "Friend deleted successfully" });
});

// Get all friends
app.get("/friends", (req, res) => {
  res.status(200).json(friends);
});

//Login
app.post("/login", (req, res) => {
  const { username, password } = req.body;
  const user = users.find(
    (u) => u.username === username && u.password === password,
  );
  if (!user) {
    return res.status(401).json({ message: "Invalid username or password" });
  }
  res.status(200).json({ message: "User logged in successfully" });
});

//Middleware
app.use((req, res, next) => {
  const { authorization } = req.headers;
  if (!authorization) {
    return res.status(401).json({ message: "User not authenticated" });
  }
  jwt.verify(authorization, "access", (err, decoded) => {
    if (err) {
      return res.status(401).json({ message: "User not authenticated" });
    }
    next();
  });
});

//Get all users
app.get("/users", (req, res) => {
  res.status(200).json(users);
});

//Get a user by email
app.get("/users/:email", (req, res) => {
  const { email } = req.params;
  const user = users.find((u) => u.email === email);
  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }
  res.status(200).json(user);
});

//Add a new user
app.post("/users", (req, res) => {
  const user = req.body;
  users.push(user);
  res.status(201).json({ message: "User added successfully" });
});

//Update a user
app.put("/users/:email", (req, res) => {
  const { email } = req.params;
  const user = users.find((u) => u.email === email);
  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }
  Object.assign(user, req.body);
  res.status(200).json({ message: "User updated successfully" });
});

//Delete a user
app.delete("/users/:email", (req, res) => {
  const { email } = req.params;
  const user = users.find((u) => u.email === email);
  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }
  users = users.filter((u) => u.email !== email);
  res.status(200).json({ message: "User deleted successfully" });
});

//Get all friends
app.get("/friends", (req, res) => {
  res.status(200).json(friends);
});

//Express server
app.listen(5000, () => {
  console.log("Server is running on port 5000");
});
