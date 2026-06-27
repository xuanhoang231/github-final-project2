const express = require('express');
let books = require("./booksdb.js");
let isValid = require("./auth_users.js").isValid;
let users = require("./auth_users.js").users;
const public_users = express.Router();
const axios = require('axios');

public_users.post("/register", (req,res) => {
  const username = req.body.username;
  const password = req.body.password;

  if (username && password) {
    if (!isValid(username)) { 
      users.push({"username":username,"password":password});
      return res.status(200).json({message: "User successfully registered. Now you can login"});
    } else {
      return res.status(404).json({message: "User already exists!"});    
    }
  } 
  return res.status(404).json({message: "Unable to register user."});
});

// Get the book list available in the shop
public_users.get('/',function (req, res) {
  res.send(JSON.stringify(books,null,4));
});

// Get book details based on ISBN
public_users.get('/isbn/:isbn',function (req, res) {
  const isbn = req.params.isbn;
  if (books[isbn]) {
      return res.status(200).json(books[isbn]);
  } else {
      return res.status(404).json({message: "Book not found"});
  }
 });
  
// Get book details based on author
public_users.get('/author/:author',function (req, res) {
  const author = req.params.author;
  let result = [];
  for (let key in books) {
      if (books[key].author === author) {
          result.push(books[key]);
      }
  }
  return res.status(200).json(result);
});

// Get all books based on title
public_users.get('/title/:title',function (req, res) {
  const title = req.params.title;
  let result = [];
  for (let key in books) {
      if (books[key].title === title) {
          result.push(books[key]);
      }
  }
  return res.status(200).json(result);
});

//  Get book review
public_users.get('/review/:isbn',function (req, res) {
  const isbn = req.params.isbn;
  if (books[isbn]) {
      return res.status(200).json(books[isbn].reviews);
  } else {
      return res.status(404).json({message: "Book not found"});
  }
});

// Tasks 10-13 using Axios and Promises
// Get all books using Axios
public_users.get('/async-get-books', async function (req, res) {
    try {
        const response = await axios.get('http://localhost:5000/');
        return res.status(200).json(response.data);
    } catch (error) {
        return res.status(500).json({message: "Error fetching books"});
    }
});

// Get book by ISBN using Promise
public_users.get('/promise-isbn/:isbn', function (req, res) {
    const isbn = req.params.isbn;
    new Promise((resolve, reject) => {
        if (books[isbn]) {
            resolve(books[isbn]);
        } else {
            reject("Book not found");
        }
    })
    .then(book => res.status(200).json(book))
    .catch(err => res.status(404).json({message: err}));
});

// Get book by author using async/await
public_users.get('/async-author/:author', async function (req, res) {
    const author = req.params.author;
    try {
        const response = await axios.get('http://localhost:5000/');
        const allBooks = response.data;
        let result = [];
        for (let key in allBooks) {
            if (allBooks[key].author === author) {
                result.push(allBooks[key]);
            }
        }
        return res.status(200).json(result);
    } catch (error) {
        return res.status(500).json({message: "Error fetching books"});
    }
});

// Get book by title using async/await
public_users.get('/async-title/:title', async function (req, res) {
    const title = req.params.title;
    try {
        const response = await axios.get('http://localhost:5000/');
        const allBooks = response.data;
        let result = [];
        for (let key in allBooks) {
            if (allBooks[key].title === title) {
                result.push(allBooks[key]);
            }
        }
        return res.status(200).json(result);
    } catch (error) {
        return res.status(500).json({message: "Error fetching books"});
    }
});

module.exports.general = public_users;
