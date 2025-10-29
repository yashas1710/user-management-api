import logger from "../utils/logger.js";

// a user is a in memory object , 
// replace in memory var with db here

const users = [ 
  { id: "1", name: "Yashas", email: "yashas@gmail.com", age: 21 }
];

export const getAllUsers = (req, res) => {
  logger.info("GET /api/users called");
  //use redis cache for 1 hour stamp and after 1 hour use db to update redis

  //get info from db and then return that obj 
  res.status(200).json({ status: "success", results: users.length, data: users })
};

export const createUser = (req, res) => {
  logger.info("POST /api/users body: " + JSON.stringify(req.body)); // helpful for debug
  const { name, email, age } = req.body;

  // joi can handle auto
  const newUser = { id: String(users.length + 1), name, email, age }; 

  users.push(newUser); //create entry in db so ,
  logger.info("User created: " + JSON.stringify(newUser));
  res.status(201).json({ status: "success", data: newUser });
};
