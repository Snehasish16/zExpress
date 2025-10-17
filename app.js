const fs = require('fs');
const path = require('path');
const express = require('express');
const { ifError } = require('assert');
const app = express();

function myPath(req, res, endPath) {
    fs.readFile(path.join(__dirname, endPath), 'utf-8', (err, file) => {
        if (err) {
            res.end("<h1>server side error<h1/>")
        } else {
            res.end(file)
        }
    })
}

app.get('/', (req, res) => {
    // res.end("<h1>THIS IS HOME PAGE<h1/>")
    myPath(req, res, "/pages/home.html")
})
app.get('/home', (req, res) => {
    // res.end("<h1>THIS IS HOME PAGE<h1/>")
    myPath(req, res, "/pages/home.html")
})
app.get('/about', (req, res) => {
    myPath(req, res, "/pages/about.html")
})
app.get('/signup', (req, res) => {
    myPath(req, res, "/pages/signup.html")
})
app.get('/login', (req, res) => {
    myPath(req, res, "/pages/login.html")
})
app.get('/password', (req, res) => {
    myPath(req, res, "/pages/password.html")
})
app.get('/delete', (req, res) => {
    myPath(req, res, "/pages/delete.html")
})

app.post('/signup', (req, res) => {
    req.on('data', (userDetails) => {
        user = JSON.parse(userDetails.toString());

        if (!user.name || !user.age || !user.email || !user.password) {
            return res.end(JSON.stringify({ message: "all fields required" }))
        }

        fs.readFile(path.join(__dirname, 'data.json'), 'utf-8', (err, file) => {
            if (err) {
                return res.end(JSON.stringify({ message: "server side error" }))
            } else {
                let userArr = JSON.parse(file)
                let isUser = userArr.find((ele) => ele.email == user.email)

                if (isUser) {
                    return res.end(JSON.stringify({ message: "user with this email already exist" }))
                }
                userArr.push(user)
                fs.writeFile(path.join(__dirname, "data.json"), JSON.stringify(userArr), (err, file) => {
                    if (err) {
                        return res.end(JSON.stringify({ message: "server side error" }))
                    } else {
                        return res.end(JSON.stringify({ message: "sucessfully signed up" }))
                    }
                })
            }
        })
    })
})

app.post('/login', (req, res) => {
    req.on('data', (userDetails) => {
        user = JSON.parse(userDetails.toString())

        if (!user.email || !user.password) {
            return res.end(JSON.stringify({ message: "all fields are mandatory" }))
        }
        fs.readFile(path.join(__dirname, 'data.json'), 'utf-8', (err, file) => {
            if (err) {
                return res.end(JSON.stringify({ message: "server side error" }))
            } else {
                let userArr = JSON.parse(file);
                let isUser = userArr.find((ele) => ele.email == user.email)
                if (!isUser) {
                    return res.end(JSON.stringify({ message: "user with this email doesnot exists" }))
                } else if (isUser.password != user.password) {
                    return res.end(JSON.stringify({ message: "invalid password" }))
                } else {
                    return res.end(JSON.stringify({ message: "logged in sucessfully" }))
                }
            }
        })
    })
})

app.delete('/delete', (req, res) => {
    req.on('data', (userDetails) => {
        const user = JSON.parse(userDetails.toString());
        if (!user.email || !user.password) {
            return res.end(JSON.stringify({ message: "all fields are mandatory" }))
        }
        fs.readFile(path.join(__dirname, 'data.json'), 'utf-8', (err, file) => {
            if (err) {
                return res.end(JSON.stringify({ message: "server side error" }))
            } else {
                let userArr = JSON.parse(file)
                let isUser = userArr.find((ele) => ele.email === user.email)

                if (!isUser) {
                    return res.end(JSON.stringify({ message: "user with this email doesnot exist" }))
                } else if (isUser.password != user.password) {
                    return res.end(JSON.stringify({ message: "invalid password" }))
                } else {
                    userArr = userArr.filter((ele) => ele.email !== user.email)

                    fs.writeFile(path.join(__dirname, 'data.json'), JSON.stringify(userArr), (err) => {
                        if (err) {
                            return res.end(JSON.stringify({ message: "account not deleted" }))
                        }
                        return res.end(JSON.stringify({ message: `user with email ${user.email} deleted successfully` }))
                    })
                }

            }
        })
    })
})

app.put('/password', (req, res) => {
    req.on('data', (userDetails) => {
        const user = JSON.parse(userDetails.toString())
        if (!user.email || !user.password || !user.newPassword) {
            return res.end(JSON.stringify({ message: "all fields are manadatory" }))
        }
        fs.readFile(path.join(__dirname, 'data.json'), 'utf-8', (err, file) => {
            if (err) {
                return res.end(JSON.stringify({ message: "server side error" }))
            } else {
                let userArr = JSON.parse(file);
                let isUser = userArr.find((ele) => ele.email === user.email);
                if (!isUser) {
                    return res.end(JSON.stringify({ message: "user with this email doesnot exist" }))
                } else if (isUser.password !== user.password) {
                    return res.end(JSON.stringify({ message: "invalid password" }))
                } else {
                    isUser.password = user.newPassword
                    fs.writeFile(path.join(__dirname, 'data.json'), JSON.stringify(userArr), (err) => {
                        if (err) {
                            return res.end(JSON.stringify({ message: "password not updated" }))
                        }
                        return res.end(JSON.stringify({ message: "password updated successfully" }))
                    })
                }
            }

        })
    })
})


app.listen(8000, () => {
    console.log("server start at http://localhost:8000");
})