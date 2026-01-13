const express = require('express');
const crypto = require('crypto')
const multer = require('multer');
const bcrypt = require('bcrypt');
const cors = require('cors');
const path = require('path');
const fs = require('fs');
const session = require('express-session');
const mysql = require("mysql2");
const { json } = require('body-parser');
const { stringify } = require('querystring');
const { error } = require('console');
const { use } = require('react');
const app = express();
const bodyParser = require('body-parser');
const PORT = 5000;




app.use(cors({
    origin: 'http://localhost:3000', 
    credentials: true               
}));
app.use(express.json());
app.use(session({
    secret: 'ABNZ',
    resave: false,
    saveUninitialized: true,
    cookie: { secure: false } 
}));
app.use(bodyParser.json());

const db = mysql.createConnection({
    host: 'localhost',
    user: "root",
    password: "",
    database: 'qapp'
});


db.connect((err) => {
    if (err) {
        console.log('Database connection failed')
        return
    }

    console.log(`Connected to the MySQL database. ${PORT}`);
})


function genuniqueID(len = 20) {
    return crypto.randomBytes(len).toString('base64url').slice(0, len)

}



app.post('/saveAnswers', (req, res) => {
    const username = req.session.username

    const {

        link,
        ans,
        qno,
        take,
        type

    } = req.body;

    if (username) {

        const query22 = `
       SELECT id FROM stuans WHERE  qno  = ? AND link = ? AND username = ? AND take = ?
            
     `;

        db.execute(query22, [qno, link, username, take], (err22, result22) => {
            if (err22) {
                console.error('Error inserting data:', err22);
                return res.status(500).json({ message: 'Error saving summary.' });
            }




            if (result22.length > 0) {

                const query2 = `
        UPDATE stuans  SET
            ans = ? , type = ?
           WHERE   link =  ? AND username = ? AND qno = ? AND take = ?
            
     `;

                db.execute(query2, [ans, type, link, username, qno, take], (err, result) => {
                    if (err) {
                        console.error('Error inserting data:', err);
                        return res.status(500).json({ message: 'Error saving summary.' });
                    }


                    res.status(200).json({ message: "Saved" });
                })


            } else {

                const query2 = `
        INSERT INTO stuans
         
            (username,
            qno,
            link,
            ans ,
            take ,
            type
           
           )  VALUES (?,?,?,?,?,?)
            
     `;

                db.execute(query2, [username, qno, link, ans, take, type], (err, result) => {
                    if (err) {
                        console.error('Error inserting data:', err);
                        return res.status(500).json({ message: 'Error saving summary.' });
                    }


                    res.status(200).json({ message: "Saved" });
                })


            }





        })









    } else {
        res.status(401).json({ message: "Invalid Login" });
    }









})



app.post('/Getnextqno', (req, res) => {
    const username = req.session.username

    const {

        link,


        take

    } = req.body;

    if (username) {

        const query22 = `
    SELECT qno FROM stuans WHERE take = ? AND link = ? AND username = ? ORDER BY id DESC;
            
     `;

        db.execute(query22, [take, link, username], (err22, result22) => {
            if (err22) {
                console.error('Error inserting data:', err22);
                return res.status(500).json({ message: 'Error saving summary.' });
            }


            return res.status(200).json(result22);







        })









    } else {
        res.status(401).json({ message: "Invalid Login" });
    }









})

app.post('/ispublished', (req, res) => {
    const username = req.session.username

    const {

        link,


    } = req.body;

    if (username) {

        const query22 = `
        SELECT ispublished FROM quizes  WHERE username = ? AND link = ?
            
     `;

        db.execute(query22, [username, link], (err22, result22) => {
            if (err22) {
                console.error('Error inserting data:', err22);
                return res.status(500).json({ message: 'Error saving summary.' });
            }


            return res.status(200).json(result22);







        })









    } else {
        res.status(401).json({ message: "Invalid Login" });
    }









})
app.post('/updatedraft', (req, res) => {
    const username = req.session.username

    const {

        link,


    } = req.body;

    if (username) {

        const query22 = `
        UPDATE quizes SET ispublished = ? WHERE username = ? AND link = ?
            
     `;

        db.execute(query22, [1, username, link], (err22, result22) => {
            if (err22) {
                console.error('Error inserting data:', err22);
                return res.status(500).json({ message: 'Error saving summary.' });
            }


            return res.status(200).json({ message: 'Ok.' });







        })









    } else {
        res.status(401).json({ message: "Invalid Login" });
    }









})


app.post('/savesessionsta', (req, res) => {
    const username = req.session.username

    const {

        link,
        type,

        take

    } = req.body;

    if (username) {

        const query22 = `
      UPDATE take SET type = ? WHERE username = ? AND term = ? AND link = ?
            
     `;

        db.execute(query22, [type, username, take, link], (err22, result22) => {
            if (err22) {
                console.error('Error inserting data:', err22);
                return res.status(500).json({ message: 'Error saving summary.' });
            }


            return res.status(200).json({ message: 'Ok.' });







        })









    } else {
        res.status(401).json({ message: "Invalid Login" });
    }









})

app.post('/AddTake', (req, res) => {
    const username = req.session.username

    const {
        st, et, term, link, dt

    } = req.body;

    if (username) {

        const query2 = `
        INSERT INTO take
         
            (username,
        
            et,
            term ,
            link ,
            dt 
           )  VALUES (?,?,?,?,?)
            
     `;

        db.execute(query2, [username, et, term, link, dt], (err, result) => {
            if (err) {
                console.error('Error inserting data:', err);
                return res.status(500).json({ message: 'Error saving summary.' });
            }






            res.status(200).json({ message: "You taking the quiz" });

        })


    } else {
        res.status(401).json({ message: "Invalid Login" });
    }









})

app.post('/AddTake2', (req, res) => {
    const username = req.session.username

    const {
        st, et, term, link, dt

    } = req.body;

    if (username) {

        const query2 = `
        INSERT INTO take
         
            (username,
        
           
            term ,
            link
           
           )  VALUES (?,?,?)
            
     `;

        db.execute(query2, [username, term, link], (err, result) => {
            if (err) {
                console.error('Error inserting data:', err);
                return res.status(500).json({ message: 'Error saving summary.' });
            }






            res.status(200).json({ message: "You taking the quiz" });

        })


    } else {
        res.status(401).json({ message: "Invalid Login" });
    }









})


app.post('/SaveQuestion', (req, res) => {
    const username = req.session.username

    const {
        dirans,
        correctans,

        question,       // maps to mainans
        answers,
        pic_ans,
        type,           // maps to catlistselected

        mainimg,

        qno,
        link,
        points         // maps to QId
    } = req.body;

    if (username) {
        const query = 'SELECT (username) as e FROM quizes WHERE link = ?';


        db.query(query, [link], (err, results) => {


            if (type == 3) {


                const qsel = "SELECT id from questions WHERE link = ? AND qno = ?"
                db.query(qsel, [link, qno], (err, results) => {
                    if (results[0]?.id != null && results[0]?.id != '') {
                        const query2 = `
     UPDATE questions
SET
    question = ?,
    answers = ?,
    pic_ans = ?,
   
    type = ?,
   
    completed = ?,
    correctAns = ?,
    points = ?
  
WHERE qno = ? AND link = ?
;`

                        db.execute(query2, [question, dirans, `[]`, type, 'yes', dirans, points, qno, link], (err, result) => {
                            if (err) {
                                console.error('Error inserting data:', err);
                                return res.status(500).json({ message: 'Error saving summary.' });
                            }
                            res.status(200).json({ message: (link) });
                        })


                    } else {

                        const query2 = `
        INSERT INTO questions
         
            (question,
            answers,
            pic_ans,
            type ,
           
            completed ,
            correctAns,
             qno ,link , points)  VALUES (?,?,?,?,?,?,?,? , ?)
            
     `;



                        db.execute(query2, [question, dirans, `[]`, type, 'yes', dirans, qno, link, points], (err, result) => {
                            if (err) {
                                console.error('Error inserting data:', err);
                                return res.status(500).json({ message: 'Error saving summary.' });
                            }
                            res.status(200).json({ message: (link) });
                        })


                    }
                })





            } else {

                const qsel = "SELECT id from questions WHERE link = ? AND qno = ?"
                db.query(qsel, [link, qno], (err, results) => {
                    if (results[0]?.id != null && results[0]?.id != '') {
                        const query2 = `
        UPDATE questions
SET
    question = ?,
    answers = ?,
    dir_pic = ?,
    type = ?,
   
    completed = ?,
    correctAns = ?,
    points = ?
  
WHERE qno  = ? AND link = ?`;

                        db.execute(query2, [question, answers, ``, type, 'yes', correctans, points, qno, link], (err, result) => {
                            if (err) {
                                console.error('Error inserting data:', err);
                                return res.status(500).json({ message: 'Error saving summary.' });
                            }

                            let dir = path.join("uploads", "serverres", "Aimage", String(link), String(qno), "dirc")

                            deleteDir(dir)


                            res.status(200).json({ message: (link) });
                        })

                    } else {
                        const query2 = `
        INSERT INTO questions
         
            (question,
            answers,
            dir_pic,
            type ,
          
            completed, correctAns
             qno ,link , points)  VALUES (?,?,?,?,?,?,?,? , ?)
            
     `;

                        db.execute(query2, [question, answers, ``, type, 'yes', correctans, qno, link, points], (err, result) => {
                            if (err) {
                                console.error('Error inserting data:', err);
                                return res.status(500).json({ message: 'Error saving summary.' });
                            }

                            let dir = path.join("uploads", "serverres", "Aimage", String(link), String(qno), "dirc")

                            deleteDir(dir)
                            res.status(200).json({ message: (link) });
                        })
                    }
                })






            }


        })

    } else {
        res.status(401).json({ message: "Invalid Login" });
    }









})

app.post('/Createquiz', (req, res) => {

    const {
        quizname,
        accesstype,
        accesslink, username,
        timinmin,
        navigation,
        attemts,
        attemptstatus
        // maps to QId
    } = req.body;
    const query = 'SELECT (username) as e FROM user_details WHERE username = ?';


    db.query(query, [username], (err, results) => {

        if (results[0]?.e == username) {



            const query2 = `
        INSERT INTO quizes
         
            (link,
            quizname,
            accesstype,
            accesslink ,
            navigation,
            minutes,
            attempts,
            attemptstatus,
            username
            )  VALUES (?,?,?,?,?,?,? ,?,?)
            
     `;

            const link = genuniqueID()

            db.execute(query2, [link, quizname, accesstype, accesslink, navigation, timinmin, attemts, attemptstatus, username], (err, result) => {
                if (err) {
                    console.error('Error inserting data:', err);
                    return res.status(500).json({ message: 'Error saving summary.' });
                }


                res.status(200).json({ link: link });
            })









        } else {
            return res.status(200).json({ results })
        }










    })
})


app.post('/Register', (req, res) => {

    const {
        username,
        password,
        sta,
        lectures

        // maps to QId
    } = req.body;


    const query = `
       SELECT username FROM user_details WHERE username = ?
            
     `;

    const saltRound = 10
    bcrypt.hash(password, saltRound, (err, hashedPassword) => {
        if (err) {
            return res.status(400).json({ message: 'IEncryption failed !.' });
        }
        db.execute(query, [username], (err, result) => {
            if (err) {
                console.error('Error inserting data:', err);
                return res.status(500).json({ message: 'Error saving summary.' });
            }

            if (result.length > 0) {
                res.status(400).json({ message: "Username Already Exist" });

            } else {



                const query2 = `
        INSERT INTO user_details
         
            (username,
            password,sta
          
            )  VALUES (?,?, ?)
            
     `;





                db.execute(query2, [username, hashedPassword, sta], (err, result) => {
                    if (err) {
                        console.error('Error inserting data:', err);
                        return res.status(400).json({ message: 'Error saving summary.' });
                    }

                    (lectures).forEach(element => {
                        const query3 = `
        INSERT INTO grouping
         
            (student,
            lectures
          
            )  VALUES (?,?)
            
     `;

                        db.execute(query3, [username, element], (err, result) => {
                            if (err) {
                                console.error('Error inserting data:', err);
                                return res.status(400).json({ message: 'Error saving summary.' });
                            }



                        })

                    });

                    res.status(200).json({ message: "Registered" });




                })



            }


        })



    })







})



app.post('/updateshuffle', (req, res) => {
    const username = req.session.username


    const {
        link,
        arr
        // maps to QId
    } = req.body;


    const query = `
       UPDATE take SET shuffle  = ? WHERE link = ? AND username = ?
            
     `;



    db.execute(query, [arr  , link , username], (err, result) => {
        if (err) {
            console.error('Error inserting data:', err);
            return res.status(400).json({ message: 'Error saving summary.' });
        }


        res.status(200).json(result);
    })






})






app.post('/Login', (req, res) => {

    const {
        username,
        password        // maps to QId
    } = req.body;


    const query = `
       SELECT username , password , sta FROM user_details WHERE username = ?;
            
     `;

    db.execute(query, [username], (err, result) => {
        if (err) {
            console.error('Error inserting data:', err);
            return res.status(400).json({ message: 'Error DB' });
        }




        if (result.length > 0) {

            bcrypt.compare(password, result[0]?.password, (err, isMatch) => {
                if (err) {
                    console.error('Error inserting data:', err);
                    return res.status(400).json({ message: 'Error hashing' + err });
                }


                if (isMatch) {

                    req.session.username = username

                    res.status(200).json(result);
                } else {
                    res.status(400).json({ message: 'LInvalid Loggedogged' });
                }

            })


        } else {
            res.status(400).json({ message: 'Invalid Login' });
        }
    })

})

app.post('/getAllstuans', (req, res) => {


    const username = req.session.username
    const { link, term, username2 } = req.body

    if (username) {

        const query = `
    SELECT ans , qno , type FROM stuans    WHERE link = ? AND username = ? AND take  = ? ORDER BY qno ASC
            
     `;



        db.execute(query, [link, username2, term], (err, result) => {
            if (err) {
                console.error('Error inserting data:', err);
                return res.status(400).json({ message: 'Error saving summary.' });
            }


            res.status(200).json(result);
        })

    }



});


app.post('/getAlltermdataforstuforapp', (req, res) => {


    const username = req.session.username


    if (username) {

        const query = `
  SELECT t.id,  t.link ,  t.term   , q.username , q.quizname FROM take t INNER JOIN quizes q ON t.link = q.link WHERE t.username =?
            
     `;



        db.execute(query, [username], (err, result) => {
            if (err) {
                console.error('Error inserting data:', err);
                return res.status(400).json({ message: 'Error saving summary.' });
            }


            res.status(200).json(result);
        })

    }



});

app.post('/getAllQnadty', (req, res) => {


    const username = req.session.username
    const { link } = req.body

    if (username) {

        const query = `
    SELECT correctAns , type , points , qno  , question   FROM questions    WHERE link = ?  AND completed = ? ORDER BY qno ASC
            
     `;



        db.execute(query, [link, 'yes'], (err, result) => {
            if (err) {
                console.error('Error inserting data:', err);
                return res.status(400).json({ message: 'Error saving summary.' });
            }


            res.status(200).json(result);
        })

    }



});


app.post('/Getuserevery', (req, res) => {



    if (req.session.username) {
        res.status(200).json({ username: req.session.username });
    } else {
        res.status(401).json({ message: 'Not logged in' });
    }
});




app.post('/GetAllLectures', (req, res) => {


    const {
        username
        // maps to QId
    } = req.body;


    const query = `
       SELECT lectures FROM grouping WHERE student = ?
            
     `;



    db.execute(query, [username], (err, result) => {
        if (err) {
            console.error('Error inserting data:', err);
            return res.status(400).json({ message: 'Error saving summary.' });
        }


        res.status(200).json(result);
    })






})


app.post('/getstudents', (req, res) => {

    const username = req.session.username
    const { link } = req.body





    const query = `
       SELECT DISTINCT student as username FROM grouping WHERE lectures = ?
            
     `;



    db.execute(query, [username], (err, result) => {
        if (err) {
            console.error('Error inserting data:', err);
            return res.status(400).json({ message: 'Error saving summary.' });
        }


        res.status(200).json(result);
    })






})

app.post('/getterms', (req, res) => {


    const { link, username } = req.body





    const query = `
       SELECT * FROM take WHERE username = ?  AND link  = ?
            
     `;



    db.execute(query, [username, link], (err, result) => {
        if (err) {
            console.error('Error inserting data:', err);
            return res.status(400).json({ message: 'Error saving summary.' });
        }


        res.status(200).json(result);
    })






})
app.post('/getquizes', (req, res) => {

    const username = req.session.username





    const query = `
       SELECT quizname , link , isminusmarks FROM quizes WHERE username = ?
            
     `;



    db.execute(query, [username], (err, result) => {
        if (err) {
            console.error('Error inserting data:', err);
            return res.status(400).json({ message: 'Error saving summary.' });
        }


        res.status(200).json(result);
    })






})



app.post('/gettakes', (req, res) => {

    const username = req.session.username







    if (username) {


        const query = `
       SELECT sta FROM user_details WHERE username = ?
            
     `;



        db.execute(query, [username], (err, result) => {
            if (err) {
                console.error('Error inserting data:', err);
                return res.status(400).json({ message: 'Error saving summary.' });
            }


            if (result.length > 0) {

                const query2 = `
       SELECT marks , term  , dt , et FROM take WHERE username = ?  ORDER BY id DESC
            
     `;



                db.execute(query2, [username], (err55, result55) => {
                    if (err) {
                        console.error('Error inserting data:', err);
                        return res.status(400).json({ message: 'Error saving summary.' });
                    }
                    return res.status(200).json(result55);

                })


            } else {
                return res.status(403).json({ message: 'error' });
            }


        })



    } else {
        return res.status(403).json({ message: 'error' });
    }



})

app.post('/SubmitQuiz', (req, res) => {

    const username = req.session.username

    const { link, term, st, dt } = req.body







    if (username) {


        const query = `
       SELECT sta FROM user_details WHERE username = ?
            
     `;





        const query2 = `
       UPDATE take SET dt = ? ,  et = ? WHERE link = ? AND  term = ? AND username = ?
            
     `;



        db.execute(query2, [dt, st, link, term, username], (err, result55) => {
            if (err) {
                console.error('Error inserting data:', err);
                return res.status(400).json({ message: 'Error saving summary.' });
            }
            return res.status(200).json(result55);

        })







    } else {
        return res.status(403).json({ message: 'error' });
    }



})

app.post('/IsAccess', (req, res) => {

    const username = req.session.username


    const {
        link
        // maps to QId
    } = req.body;


    if (username) {


        const squary = "SELECT  link FROM quizes WHERE link = ?"
        db.execute(squary, [link], (serr, sresult) => {
            if (serr) {
                console.error('Error inserting data:', serr);
                return res.status(400).json({ message: 'Error saving summary.' });
            }

            if (sresult.length == 0) {

                return res.status(404).json({ message: 'Invalid link :-)' });

            } else {








                const query22 = `
       SELECT sta FROM user_details WHERE username = ?
            
     `;



                db.execute(query22, [username], (err, result22) => {
                    if (err) {
                        console.error('Error inserting data:', err);
                        return res.status(400).json({ message: 'Error saving summary.' });
                    }

                    //now i need check the username includes in the results 



                    if (result22[0].sta == 0) {


                        return res.status(403).json({ message: 'denied' });




                    } else {
                        const query = `
       SELECT username FROM quizes WHERE link = ?
            
     `;



                        db.execute(query, [link], (err, result) => {
                            if (err) {
                                console.error('Error inserting data:', err);
                                return res.status(400).json({ message: 'Error.' });
                            }



                            if (username == result[0]?.username) {
                                return res.status(200).json({ message: 'access' });
                            } else {
                                return res.status(500).json({ message: 'denied' });
                            }

                        })


                    }




                })


            }

        })

    } else {
        res.status(401).json({ message: 'Invalid Username' })
    }



})

app.post('/Logout', (req, res) => {
    req.session.destroy(err => {
        if (err) {

            return res.status(500).json({ message: 'Logout failed' });
        }

        // Optional: clear cookie on client
        res.clearCookie('username'); // 'connect.sid' is default session cookie name
        return res.status(200).json({ message: 'Logged out successfully' });
    });
});

app.post('/IsValidforleconly', (req, res) => {
    const username = req.session.username




    if (username) {














        const query22 = `
       SELECT sta FROM user_details WHERE username = ?
            
     `;



        db.execute(query22, [username], (err, result22) => {
            if (err) {
                console.error('Error inserting data:', err);
                return res.status(400).json({ message: 'Error saving summary.' });
            }

            //now i need check the username includes in the results 



            if (result22[0].sta == 0) {
                return res.status(401).json({ message: 'No Access.' });

            }
            return res.status(200).json({ message: 'Access.' });




        })



    }
})

app.post('/IsValid', (req, res) => {

    const username = req.session.username


    const {
        link
        // maps to QId
    } = req.body;


    if (username) {



        const squary = "SELECT  link FROM quizes WHERE link = ?"
        db.execute(squary, [link], (serr, sresult) => {
            if (serr) {
                console.error('Error inserting data:', serr);
                return res.status(400).json({ message: 'Error saving summary.' });
            }

            if (sresult.length == 0) {

                return res.status(404).json({ message: 'Invalid link :-)' });

            } else {








                const query22 = `
       SELECT sta FROM user_details WHERE username = ?
            
     `;



                db.execute(query22, [username], (err, result22) => {
                    if (err) {
                        console.error('Error inserting data:', err);
                        return res.status(400).json({ message: 'Error saving summary.' });
                    }

                    //now i need check the username includes in the results 



                    if (result22[0].sta == 0) {


                        const query = `
       SELECT username FROM quizes WHERE link = ?
            
     `;



                        db.execute(query, [link], (err, result) => {
                            if (err) {
                                console.error('Error inserting data:', err);
                                return res.status(400).json({ message: 'Error saving summary.' });
                            }


                            const query2 = `
       SELECT lectures FROM grouping WHERE student = ?
            
     `;



                            db.execute(query2, [username], (err, result2) => {
                                if (err) {
                                    console.error('Error inserting data:', err);
                                    return res.status(400).json({ message: 'Error saving summary.' });
                                }

                                //now i need check the username includes in the results 

                                const lectures = result2.map(row => row.lectures);

                                // Now, check if some username is included in the result (adjust as needed)


                                if (lectures.includes(result[0]?.username)) {


                                    // Username is involved in this lecture group
                                    return res.status(200).json({ message: 'access' });
                                } else {
                                    return res.status(403).json({ message: 'denied' });
                                }




                            })






                        })

                    } else {


                        return res.status(403).json({ message: 'denied' });



                    }




                })


            }

        })

    } else {
        res.status(401).json({ message: "Invalid user" })
    }





})




app.post('/autorizing1', (req, res) => {

    const username = req.session.username


    const {
        link, term, username2
        // maps to QId
    } = req.body;



    if (username) {



        const squary = "SELECT  link FROM quizes WHERE username = ?"
        db.execute(squary, [username], (serr, sresult) => {
            if (serr) {
                console.error('Error inserting data:', serr);
                return res.status(400).json({ message: 'Error saving summary.' });
            }

            if (sresult.length == 0) {

                return res.status(404).json({ message: 'Invalid link :-)' });

            } else {








                const query22 = `
       SELECT sta FROM user_details WHERE username = ?
            
     `;



                db.execute(query22, [username], (err, result22) => {
                    if (err) {
                        console.error('Error inserting data:', err);
                        return res.status(400).json({ message: 'Error saving summary.' });
                    }

                    //now i need check the username includes in the results 



                    if (result22[0].sta == 0) {
                        return res.status(409).json({ message: 'denied' });

                    } else {
                        const query = `
       SELECT student FROM grouping WHERE lectures = ? AND student = ?
            
     `;



                        db.execute(query, [username , username2] , (err, result) => {
                            if (err) {
                                console.error('Error inserting data:', err);
                                return res.status(400).json({ message: 'Error saving summary.' });
                            }


                      

                            if (result.length > 0) {

                                const query22 = `
       SELECT term FROM take WHERE link = ? AND username= ? AND term = ?
            
     `;
                                db.execute(query22, [link, username2, term], (err, result7) => {
                                    if (err) {
                                        console.error('Error inserting data:', err);
                                        return res.status(400).json({ message: 'Error saving summary.' });
                                    }

                                    if (result7.length > 0) {

                                        return res.status(200).json({ message: 'denied' });
                                    } else {
                                        return res.status(403).json({ message: 'denied' });
                                    }

                                })


                            } else {
                                return res.status(560).json({ message: 'denied' });
                            }

                        })


                    }




                })


            }

        })

    } else {
        res.status(401).json({ message: "Invalid user" })
    }





})

app.post('/autorizing11', (req, res) => {

    const username = req.session.username


    const {
        link, term
        // maps to QId
    } = req.body;



    if (username) {



        const squary = "SELECT  link FROM quizes WHERE username = ?"
        db.execute(squary, [username], (serr, sresult) => {
            if (serr) {
                console.error('Error inserting data:', serr);
                return res.status(400).json({ message: 'Error saving summary.' });
            }










            const query22 = `
       SELECT sta FROM user_details WHERE username = ?
            
     `;



            db.execute(query22, [username], (err, result22) => {
                if (err) {
                    console.error('Error inserting data:', err);
                    return res.status(400).json({ message: 'Error saving summary.' });
                }

                //now i need check the username includes in the results 



                if (result22[0].sta == 1) {
                    return res.status(403).json({ message: 'denied' });

                } else {
                    const query = `
       SELECT link FROM take WHERE username = ? AND term  = ? AND link = ?
            
     `;



                    db.execute(query, [username, term, link], (err, result) => {
                        if (err) {
                            console.error('Error inserting data:', err);
                            return res.status(400).json({ message: 'Error saving summary.' });
                        }



                        if (link == result[0]?.link) {
                            return res.status(200).json({ message: 'denied' });
                        } else {
                            return res.status(401).json({ message: 'denied' });
                        }






                    })


                }




            })




        })

    } else {
        res.status(401).json({ message: "Invalid user" })
    }





})


app.post('/IsValid2', (req, res) => {

    const username = req.session.username


    const {
        link
        // maps to QId
    } = req.body;


    if (username) {



        const squary = "SELECT  link FROM quizes WHERE link = ?"
        db.execute(squary, [link], (serr, sresult) => {
            if (serr) {
                console.error('Error inserting data:', serr);
                return res.status(400).json({ message: 'Error saving summary.' });
            }

            if (sresult.length == 0) {

                return res.status(404).json({ message: 'Invalid link :-)' });

            } else {








                const query22 = `
       SELECT sta FROM user_details WHERE username = ?
            
     `;



                db.execute(query22, [username], (err, result22) => {
                    if (err) {
                        console.error('Error inserting data:', err);
                        return res.status(400).json({ message: 'Error saving summary.' });
                    }

                    //now i need check the username includes in the results 



                    if (result22[0].sta == 0) {
                        return res.status(403).json({ message: 'denied' });

                    } else {
                        const query = `
       SELECT link FROM quizes WHERE username = ?
            
     `;



                        db.execute(query, [username], (err, result) => {
                            if (err) {
                                console.error('Error inserting data:', err);
                                return res.status(400).json({ message: 'Error saving summary.' });
                            }

                            if (link == result[0]?.link) {
                                return res.status(200).json({ message: 'access' });
                            } else {
                                return res.status(403).json({ message: 'denied' });
                            }

                        })


                    }




                })


            }

        })

    } else {
        res.status(401).json({ message: "Invalid user" })
    }





})



app.post('/GetAllLecturesquizes', (req, res) => {


    const {
        username
        // maps to QId
    } = req.body;


    const query = `
       SELECT link , quizname ,id FROM quizes WHERE username = ?
            
     `;



    db.execute(query, [username], (err, result) => {
        if (err) {
            console.error('Error inserting data:', err);
            return res.status(400).json({ message: 'Error saving summary.' });
        }


        res.status(200).json(result);
    })






})


app.post('/getALLLec', (req, res) => {


    const query = `
       SELECT username FROM user_details WHERE sta = ?
            
     `;



    db.execute(query, ['1'], (err, result) => {
        if (err) {
            console.error('Error inserting data:', err);
            return res.status(400).json({ message: 'Error saving summary.' });
        }


        res.status(200).json(result);
    })






})

app.post('/gettakeinformationj', (req, res) => {


    const { link, username } = req.body







    if (username) {
        const query = `
       SELECT * FROM take WHERE username = ? and link = ? ORDER BY id DESC
            
     `;
        db.execute(query, [username, link], (err, result) => {
            if (err) {
                console.error('Error inserting data:', err);
                return res.status(400).json({ message: 'Error saving summary.' });
            }


            res.status(200).json(result);
        })


    } else {

        res.status(403).json({ message: 'not valid' })
    }





})



app.post('/checkDraft', (req, res) => {

    const username = req.session.username

    const { link } = req.body







    if (username) {
        const query = `
       SELECT  COUNT(id) as s FROM questions WHERE  link = ?  AND completed = ?
            
     `;
        db.execute(query, [link, 'no'], (err, result) => {
            if (err) {
                console.error('Error inserting data:', err);
                return res.status(400).json({ message: 'Error saving summary.' });
            }


            res.status(200).json(result);
        })


    } else {

        res.status(403).json({ message: 'not valid' })
    }





})

app.post('/gettakeinformationj2', (req, res) => {

    const username = req.session.username
    const { link } = req.body







    if (username) {
        const query = `
       SELECT * FROM take WHERE username = ? and link = ? ORDER BY id DESC
            
     `;
        db.execute(query, [username, link], (err, result) => {
            if (err) {
                console.error('Error inserting data:', err);
                return res.status(400).json({ message: 'Error saving summary.' });
            }


            res.status(200).json(result);
        })


    } else {

        res.status(403).json({ message: 'not valid' })
    }





})


app.post('/gettakeinformation', (req, res) => {

    const username = req.session.username
    const { link } = req.body







    if (username) {
        const query = `
       SELECT * FROM take WHERE username = ? and link = ? ORDER BY id DESC
            
     `;
        db.execute(query, [username, link], (err, result) => {
            if (err) {
                console.error('Error inserting data:', err);
                return res.status(400).json({ message: 'Error saving summary.' });
            }


            res.status(200).json(result);
        })


    } else {

        res.status(403).json({ message: 'not valid' })
    }





})



app.post('/updatemarks2', (req, res) => {
    const { points, username2, link, comment, term, qno } = req.body;

    const sql = `
  UPDATE stuans SET mkarks = ? , sta = ? WHERE link = ? AND username = ? AND take = ? AND qno =?
  `;


    db.query(sql, [
        points,
        comment,
        link,
        username2,
        term,
        qno

    ], (err) => {
        if (err) {
            console.error('Insert error:', err);
        }


    });


    return res.status(200).json({ message: 'Success' })


});



app.post('/gettotot', (req, res) => {
    const { username2, link, term } = req.body;

    const sql = `
 SELECT SUM(mkarks) as tot FROM stuans WHERE username = ? AND link = ? AND take = ?  `;


    db.query(sql, [username2, link, term], (err, results) => {
        if (err) {
            console.error('Query error:', err);
            return res.status(500).json({ message: 'Database error' });
        }

        // Send the result back to the client
        return res.status(200).json({ total: results[0].tot || 0 });
    });


});

app.post('/gettoto55', (req, res) => {

    const username2 = req.session.username
    const { link, term } = req.body;

    const sql = `
 SELECT marks as tot FROM take WHERE username = ? AND link = ? AND term = ?  `;


    db.query(sql, [username2, link, term], (err, results) => {
        if (err) {
            console.error('Query error:', err);
            return res.status(500).json({ message: 'Database error' });
        }

        // Send the result back to the client
        return res.status(200).json(results);
    });


});
app.post('/updatemarks', (req, res) => {
    const { username2, link, marks, term, totalmarks } = req.body;

    const sql = `
  UPDATE take SET marks = ? , totalmarks = ? WHERE link = ? AND username = ? AND term = ?
  `;


    db.query(sql, [
        marks,
        totalmarks,
        link,
        username2,
        term

    ], (err) => {
        if (err) {
            console.error('Insert error:', err);
        }


    });


    return res.status(200).json({ message: 'Success' })


});


app.post('/updatemarks22', (req, res) => {
    const { username2, link, marks, term } = req.body;

    const sql = `
  UPDATE take SET marks = ?  WHERE link = ? AND username = ? AND term = ?
  `;


    db.query(sql, [
        marks,
        link,
        username2,
        term

    ], (err) => {
        if (err) {
            console.error('Insert error:', err);
        }


    });


    return res.status(200).json({ message: 'Success' })


});
app.post('/upload-quiz', (req, res) => {
    const { quizData, link } = req.body;

    const sql = `
    INSERT INTO questions (link, qno, question, answers, pic_ans, type, completed, correctAns , points)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `;

    quizData.forEach((q) => {
        db.query(sql, [
            link,
            q.qno,
            q.question,
            q.type != 3 ? JSON.stringify(q.answers) : q.answers,
            q.pic_ans,
            q.type,
            q.completed,
            q.correctAns,
            q.points
        ], (err) => {
            if (err) {
                console.error('Insert error:', err);
            }
        });
    });

    return res.status(200).json({ message: 'Success' })


});

app.post('/upload-marks', (req, res) => {
    const { quizData, link, username2, term } = req.body;

    const sql = `
    UPDATE stuans SET mkarks = ?  , sta = ? WHERE take = ? AND link = ?  AND  username = ?  AND qno = ? 
  `;

    quizData.forEach((q) => {


        db.query(sql, [
            q.marks,
            q.sta,
            term,

            link,

            username2,
            q.qno


        ], (err) => {
            if (err) {
                console.error('Insert error:', err);
            }
        });
    });

    return res.status(200).json({ message: 'Success' })


});


app.post('/DelQuiz', (req, res) => {

    const {
        username,
        link
        // maps to QId
    } = req.body;
    const query = 'SELECT (username) as e FROM user_details WHERE username = ?';


    db.query(query, [username], (err, results) => {

        if (results[0]?.e == username) {



            const query2 = `
        DELETE FROM quizes
         
           WHERE link = ?
            
     `;


            const query3 = `
        DELETE FROM take
         
           WHERE link = ?
            
     `;

            const query4 = `
        DELETE FROM questions
         
           WHERE link = ?
            
     `;




            db.execute(query2, [link], (err, result) => {
                if (err) {
                    console.error('Error inserting data:', err);
                    return res.status(500).json({ message: 'Error saving summary.' });
                }

                db.execute(query3, [link], (err, result) => {
                    if (err) {
                        console.error('Error inserting data:', err);
                        return res.status(500).json({ message: 'Error saving summary.' });
                    }

                    db.execute(query4, [link], (err, result) => {
                        if (err) {
                            console.error('Error inserting data:', err);
                            return res.status(500).json({ message: 'Error saving summary.' });
                        }


                        res.status(200).json({ message: 'Deleted !' });
                    })


                })





            })









        } else {
            return res.status(200).json({ results })
        }










    })
})


app.post('/newquestion', (req, res) => {

    const {

        username,
        link,
        qno

        // maps to QId
    } = req.body;
    const query = 'SELECT (username) as e FROM user_details WHERE username = ?';


    db.query(query, [username], (err, results) => {

        if (results[0]?.e == username) {



            const query = `
        INSERT INTO questions
         
            (link,
            qno,
            completed,type
          
            )  VALUES (?,?,?,?)
            
     `;



            db.execute(query, [link, qno, "no", 0], (err, result) => {
                if (err) {
                    console.error('Error inserting data:', err);
                    return res.status(500).json({ message: 'Error saving summary.' });
                }


                const query2 = `SELECT q.qno, q.id 
    FROM questions q 
 INNER JOIN quizes qq 
  ON q.link = qq.link
    WHERE q.link = ? AND
    q.completed = "no"

      AND qq.username = ?`;

                db.query(query2, [link, username], (err2, results2) => {
                    if (err2) {

                        return res.status(500).json({ message: err2 })

                    }


                    return res.status(200).json(results2)




                })




            })









        } else {
            return res.status(200).json({ results })
        }










    })
})






// Create uploads folder if it doesn't exist
const uploadDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir);
}

// Configure Multer Storage
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'uploads/');
    },
    filename: (req, file, cb) => {
        const uniqueName = `${genuniqueID()}-${file.originalname}`;
        cb(null, uniqueName);
    }
});


const deleteDir = (dirPath) => {
    if (fs.existsSync(dirPath)) {
        fs.rmSync(dirPath, { recursive: true, force: true });

    }
};


const upload = multer({
    storage,
    fileFilter: (req, file, cb) => {
       cb(null  ,true)
    }
});

// Route to handle image upload
app.post('/upload', upload.single('file'), (req, res) => {
    const { det, Qno } = req.body;

    if (!req.file) {
        return res.status(400).json({ message: "No file uploaded" });
    }


    let new_path = path.join("uploads", "serverres", "Qimage", String(det), String(Qno))

    if (!fs.existsSync(new_path)) {
        fs.mkdirSync(new_path, { recursive: true })
    }
    let new_file_name = path.join(new_path, req.file.filename)

    try {

        fs.readdir(new_path, (err, files) => {

            if (err) {
                return;
            }

            for (const file of files) {
                const filepath = path.join(new_path, file)
                fs.unlink(filepath, (err) => {



                })
            }
        })


    } catch (err) {
        return json({ message: "Failed to move the uploaded file" })
    }




    const qsel = "SELECT id from questions WHERE link = ? AND qno = ?"
    db.query(qsel, [det, Qno], (err, results) => {
        if (results[0]?.id != null && results[0]?.id != '') {
            try {
                let orpath = req.file.path
                fs.renameSync(orpath, new_file_name); // Move file to new location

                const query = `
        UPDATE questions
        SET 
            mainimg = ?
          
            
        WHERE link = ? AND qno = ? `;

                db.execute(query, [new_file_name, det, Qno], (err, result) => {
                    if (err) {
                        console.error('Error inserting data:', err);
                        return res.status(500).json({ message: 'Error saving summary.' });
                    }

                })



                res.json({
                    message: "Image uploaded and moved successfully",
                    filename: req.file.filename,
                    path: new_file_name,
                    QId: det,
                    Qno
                });
            } catch (err) {
                console.error('File move error:', err);
                res.status(500).json({ message: "Failed to move the uploaded file" });
            }

        } else {
            try {
                let orpath = req.file.path
                fs.renameSync(orpath, new_file_name); // Move file to new location

                const query = `
        INSERT INTO questions
         
            (mainimg , link , qno)  VALUES (? , ? ,?) `;

                db.execute(query, [new_file_name, det, Qno], (err, result) => {
                    if (err) {
                        console.error('Error inserting data:', err);
                        return res.status(500).json({ message: 'Error saving summary.' });
                    }

                })



                res.json({
                    message: "Image uploaded and moved successfully",
                    filename: req.file.filename,
                    QId: det,
                    path: new_file_name,
                    Qno
                });
            } catch (err) {
                console.error('File move error:', err);
                res.status(500).json({ message: "Failed to move the uploaded file" });
            }
        }



    })



});

app.post('/uploadstu', upload.single('file'), (req, res) => {
    const username=  req.session.username
    const { det, Qno  , take} = req.body;

    if (!req.file) {
        return res.status(400).json({ message: "No file uploaded" });
    }


    let new_path = path.join("uploads", "serverres", "stuans",  String(det), String(take), String(Qno))

    if (!fs.existsSync(new_path)) {
        fs.mkdirSync(new_path, { recursive: true })
    }
    let new_file_name = path.join(new_path, req.file.filename)

    try {

        fs.readdir(new_path, (err, files) => {

            if (err) {
                return;
            }

            for (const file of files) {
                const filepath = path.join(new_path, file)
                fs.unlink(filepath, (err) => {



                })
            }
        })


    } catch (err) {
        return json({ message: "Failed to move the uploaded file" })
    }




    const qsel = "SELECT id from stuans WHERE link = ? AND qno = ? AND  take = ?"
    db.query(qsel, [det, Qno , take], (err, results) => {
        if (results[0]?.id != null && results[0]?.id != '') {
            try {
                let orpath = req.file.path
                fs.renameSync(orpath, new_file_name); // Move file to new location

                const query = `
        UPDATE stuans
        SET 
            stupic = ?
          
            
        WHERE link = ? AND qno = ? AND take = ? AND username = ? `;

                db.execute(query, [new_file_name, det, Qno , take , username], (err, result) => {
                    if (err) {
                        console.error('Error inserting data:', err);
                        return res.status(500).json({ message: 'Error saving summary.' });
                    }

                })



                res.json({
                    message: "Image uploaded and moved successfully",
                    filename: req.file.filename,
                    path: new_file_name,
                    QId: det,
                    Qno
                });
            } catch (err) {
                console.error('File move error:', err);
                res.status(500).json({ message: "Failed to move the uploaded file" });
            }

        } else {
            try {
                let orpath = req.file.path
                fs.renameSync(orpath, new_file_name); // Move file to new location

                const query = `
        INSERT INTO stuans
         
            (stupic , link , qno , take , username)  VALUES (? , ? ,? , ?  , ?) `;

                db.execute(query, [new_file_name, det, Qno , take , username], (err, result) => {
                    if (err) {
                        console.error('Error inserting data:', err);
                        return res.status(500).json({ message: 'Error saving summary.' });
                    }

                })



                res.json({
                    message: "Image uploaded and moved successfully",
                    filename: req.file.filename,
                    QId: det,
                    path: new_file_name,
                    Qno
                });
            } catch (err) {
                console.error('File move error:', err);
                res.status(500).json({ message: "Failed to move the uploaded file" });
            }
        }



    })



});

app.post('/uploaddirimage', upload.single('file'), (req, res) => {
    const { det, Qno } = req.body;

    if (!req.file) {
        return res.status(400).json({ message: "No file uploaded" });
    }


    let new_path = path.join("uploads", "serverres", "Aimage", String(det), String(Qno), "dirc")

    if (!fs.existsSync(new_path)) {
        fs.mkdirSync(new_path, { recursive: true })
    }
    let new_file_name = path.join(new_path, req.file.filename)

    try {

        fs.readdir(new_path, (err, files) => {

            if (err) {
                return;
            }

            for (const file of files) {
                const filepath = path.join(new_path, file)
                fs.unlink(filepath, (err) => {



                })
            }
        })


    } catch (err) {
        return json({ message: "Failed to move the uploaded file" })
    }




    const qsel = "SELECT id from questions WHERE link = ? AND qno = ?"
    db.query(qsel, [det, Qno], (err, results) => {
        if (results[0]?.id != null && results[0]?.id != '') {
            try {
                let orpath = req.file.path
                fs.renameSync(orpath, new_file_name); // Move file to new location

                const query = `
        UPDATE questions
        SET 
            dir_pic = ?
          
            
        WHERE link = ? AND qno = ? `;

                db.execute(query, [new_file_name, det, Qno], (err, result) => {
                    if (err) {
                        console.error('Error inserting data:', err);
                        return res.status(500).json({ message: 'Error saving summary.' });
                    }

                })



                res.json({
                    message: "Image uploaded and moved successfully",
                    filename: req.file.filename,
                    path: new_file_name,
                    QId: det,
                    Qno
                });
            } catch (err) {
                console.error('File move error:', err);
                res.status(500).json({ message: "Failed to move the uploaded file" });
            }

        } else {
            try {
                let orpath = req.file.path
                fs.renameSync(orpath, new_file_name); // Move file to new location

                const query = `
        INSERT INTO questions
         
            (dir_pic , link , qno)  VALUES (? , ? ,?) `;

                db.execute(query, [new_file_name, det, Qno], (err, result) => {
                    if (err) {
                        console.error('Error inserting data:', err);
                        return res.status(500).json({ message: 'Error saving summary.' });
                    }

                })



                res.json({
                    message: "Image uploaded and moved successfully",
                    filename: req.file.filename,
                    path: new_file_name,
                    QId: det,
                    Qno
                });
            } catch (err) {
                console.error('File move error:', err);
                res.status(500).json({ message: "Failed to move the uploaded file" });
            }
        }



    })



});



app.post('/uploadsubimage', upload.single('file'), (req, res) => {
    const { det, Qno, ind } = req.body;

    if (!req.file) {
        return res.status(501).json({ message: "No file uploaded" });
    }


    let new_path = path.join("uploads", "serverres", "Aimage", String(det), String(Qno), "mul", String(ind))

    if (!fs.existsSync(new_path)) {
        fs.mkdirSync(new_path, { recursive: true })
    }
    let new_file_name = path.join(new_path, req.file.filename)

    try {

        fs.readdir(new_path, (err, files) => {

            if (err) {
                return;
            }

            for (const file of files) {
                const filepath = path.join(new_path, file)
                fs.unlink(filepath, (err) => {



                })
            }
        })


    } catch (err) {
        return json({ message: "Failed to move the uploaded file" })
    }




    const qsel = "SELECT id from questions WHERE link = ? AND qno = ?"
    db.query(qsel, [det, Qno], (err, results) => {
        if (results[0]?.id != null && results[0]?.id != '') {
            try {
                let orpath = req.file.path
                fs.renameSync(orpath, new_file_name); // Move file to new location




                res.json({
                    message: "Image uploaded and moved successfully",
                    filename: req.file.filename,
                    path: new_file_name,
                    QId: det,
                    Qno
                });
            } catch (err) {
                console.error('File move error:', err);
                res.status(500).json({ message: "Failed to move the uploaded file" });
            }

        }



    })



});


app.post('/savepicans', (req, res) => {
    const { qno, link, picans, user_name, type, ind } = req.body
    const query = 'SELECT (username) as e FROM quizes WHERE link = ?';


    db.query(query, [link], (err, results) => {
        if (err) {
            return res.status(500).json({ message: err })

        }





        if (results[0]?.e == user_name) {

            if (type == "del") {
                let new_file_name = path.join("uploads", "serverres", "Aimage", String(link), String(qno), "mul", String(ind))
                if (fs.existsSync(new_file_name)) {
                    fs.rmSync(new_file_name, { recursive: true, force: true })
                }
            }







            const qsel = "SELECT id from questions WHERE link = ? AND qno = ?"
            db.query(qsel, [link, qno], (err, results) => {
                if (results[0]?.id != null && results[0]?.id != '') {
                    const query2 = `
     UPDATE questions
SET
  
    pic_ans = ?
   
  
  
WHERE qno = ? AND link = ?
;`

                    db.execute(query2, [picans, qno, link], (err, result) => {
                        if (err) {
                            console.error('Error inserting data:', err);
                            return res.status(500).json({ message: 'Error saving summary.' });
                        }
                        res.status(200).json({ message: "success" });
                    })


                } else {

                    const query2 = `
        INSERT INTO questions
         
            (
            pic_ans,
           
             qno ,link)  VALUES (?,?,?,?,?,?,?,?,?, ?)
            
     `;



                    db.execute(query2, [picans, qno, link], (err, result) => {
                        if (err) {
                            console.error('Error inserting data:', err);
                            return res.status(500).json({ message: 'Error saving summary.' });
                        }
                        res.status(200).json({ message: "success" });
                    })


                }
            })





        } else {
            return res.status(200).json(results)
        }






    })

})



/**
 * for deletion
 
 */

app.post('/delmainimg', (req, res) => {
    const { det, qno, file, del } = req.body;






    if (!fs.existsSync(file)) {
        return res.status(404).json({ "message": "No file found" })
    }
    let new_file_name = path.join(file)

    try {


        fs.unlinkSync(new_file_name)

        const query = `
        UPDATE questions
        SET 
            ${del} = ?
          
            
        WHERE link = ? AND qno = ? `;



        db.execute(query, ['', det, qno], (err, result) => {
            if (err) {

                return res.status(500).json({ message: 'Error saving summary.' });
            }

        })



        res.json({
            message: "Image deleted",

            path: '',


        });

    } catch (err) {
        return res.status(500).json({ message: "Failed to move the uploaded file" + err })
    }







});

app.post('/delmainimgstu', (req, res) => {
    const { det, qno, file , take} = req.body;






    if (!fs.existsSync(file)) {
        return res.status(404).json({ "message": "No file found" })
    }
    let new_file_name = path.join(file)

    try {


        fs.unlinkSync(new_file_name)

        const query = `
        UPDATE stuans
        SET 
           stupic  = ?
          
            
        WHERE link = ? AND qno = ?  AND take = ?`;



        db.execute(query, ['', det, qno , take], (err, result) => {
            if (err) {

                return res.status(500).json({ message: 'Error saving summary.' });
            }

        })



        res.json({
            message: "Image deleted",

            path: '',


        });

    } catch (err) {
        return res.status(500).json({ message: "Failed to move the uploaded file" + err })
    }







});

app.post('/delmainimg2', (req, res) => {
    const { det, qno, ind, arr } = req.body;






    let new_file_name = path.join("uploads", "serverres", "Aimage", String(det), String(qno), "mul", String(qno))

    let errmod = arr

    errmod[ind] = ""

    try {

        if (fs.existsSync(new_file_name))
            fs.rmSync(new_file_name, { recursive: true, force: true })

        const query = `
        UPDATE questions
        SET 
            pic_ans = ?
          
            
        WHERE link = ? AND qno = ? `;



        db.execute(query, [JSON.stringify(errmod), det, qno], (err, result) => {
            if (err) {

                return res.status(500).json({ message: 'Error saving summary.' });
            }

        })



        res.json({
            message: "Image deleted",

            path: '',


        });

    } catch (err) {
        return res.status(500).json({ message: "Failed to move the uploaded file" + err })
    }







});






app.post("/Getsummaries", (req, res) => {
    const { user_name, link } = req.body
    const query = 'SELECT (user_name) as e FROM quizes WHERE link = ?';

    db.query(query, [link], (err, results) => {
        if (err) {
            return res.status(500).json({ message: "Erorr" })

        }





        if (results[0]?.e == user_name) {
            const query = 'SELECT *  FROM summerizing WHERE link = ?';

            db.query(query, [link], (err2, results2) => {
                if (err2) {
                    return res.status(500).json({ message: "Erorr" })

                }

                return res.status(200).json(results2)




            })


        } else {
            return res.status(200).json(results)
        }




    })

})


app.post("/Isteacherorstu", (req, res) => {
    const username = req.session.username
    const query = 'SELECT sta  FROM user_details WHERE username = ?';

    db.query(query, [username], (err, results) => {
        if (err) {
            return res.status(500).json({ message: "Erorr" })

        }


        return res.status(200).json(results)












    })














})



app.post("/GetAll", (req, res) => {
    const username = req.session.username
    const { link, qno } = req.body








    if (username) {
        const query2 = 'SELECT * FROM questions  WHERE link = ? AND qno = ?';

        db.query(query2, [link, qno], (err2, results2) => {
            if (err2) {

                return res.status(500).json({ message: "Erorr" })

            }


            return res.status(200).json(results2)




        })


    } else {

        return res.status(401).json({ message: "Invalid Login" })
    }






















})




app.post("/GetTotalPoints", (req, res) => {
    const username = req.session.username
    const { link } = req.body








    if (username) {
        const query2 = 'SELECT  ROUND(SUM(points), 2) as tp FROM questions WHERE link= ?';

        db.query(query2, [link], (err2, results2) => {
            if (err2) {

                return res.status(500).json({ message: "Erorr" })

            }


            return res.status(200).json(results2)




        })


    } else {

        return res.status(401).json({ message: "Invalid Login" })
    }






















})
app.post("/getquizsta", (req, res) => {
    const username = req.session.username
    const { link, take } = req.body








    if (username) {
        const query2 = 'SELECT  qno  FROM stuans  WHERE link = ? AND  username = ? AND  take = ?';

        db.query(query2, [link, username, take], (err2, results2) => {
            if (err2) {

                return res.status(500).json({ message: "Erorr" })

            }


            return res.status(200).json(results2)




        })


    } else {

        return res.status(401).json({ message: "Invalid Login" })
    }






















})

app.post("/getans", (req, res) => {
    const username = req.session.username
    const { link, qno, term } = req.body








    if (username) {
        const query2 = 'SELECT * FROM stuans  WHERE link = ? AND qno = ? AND username = ? AND take = ?';

        db.query(query2, [link, qno, username, term], (err2, results2) => {
            if (err2) {

                return res.status(500).json({ message: "Erorr" })

            }


            return res.status(200).json(results2)




        })


    } else {

        return res.status(401).json({ message: "Invalid Login" })
    }






















})

app.post("/getans2", (req, res) => {

    const { link, qno, term, username } = req.body








    if (username) {
        const query2 = 'SELECT * FROM stuans  WHERE link = ? AND qno = ? AND username = ? AND take = ?';

        db.query(query2, [link, qno, username, term], (err2, results2) => {
            if (err2) {

                return res.status(500).json({ message: "Erorr" })

            }


            return res.status(200).json(results2)




        })


    } else {

        return res.status(401).json({ message: "Invalid Login" })
    }






















})
app.post("/getans22", (req, res) => {

    const username = req.session.username

    const { link, qno, term } = req.body








    if (username) {
        const query2 = 'SELECT * FROM stuans  WHERE link = ? AND qno = ? AND username = ? AND take = ?';

        db.query(query2, [link, qno, username, term], (err2, results2) => {
            if (err2) {

                return res.status(500).json({ message: "Erorr" })

            }


            return res.status(200).json(results2)




        })


    } else {

        return res.status(401).json({ message: "Invalid Login" })
    }






















})


app.post("/GetAllquizdata", (req, res) => {
    const username = req.session.username
    const { link } = req.body








    if (username) {
        const query2 = 'SELECT * FROM quizes  WHERE link = ? ';

        db.query(query2, [link], (err2, results2) => {
            if (err2) {

                return res.status(500).json({ message: "Erorr" })

            }


            return res.status(200).json(results2)




        })


    } else {

        return res.status(401).json({ message: "Invalid Login" })
    }






















})

app.post("/GetAllquizdata2", (req, res) => {

    const { link, username } = req.body








    if (username) {
        const query2 = 'SELECT * FROM quizes  WHERE link = ? ';

        db.query(query2, [link], (err2, results2) => {
            if (err2) {

                return res.status(500).json({ message: "Erorr" })

            }


            return res.status(200).json(results2)




        })


    } else {

        return res.status(401).json({ message: "Invalid Login" })
    }






















})

app.post("/GetAllquizdata22", (req, res) => {

    const username = req.session.username

    const { link } = req.body








    if (username) {
        const query2 = 'SELECT * FROM quizes  WHERE link = ? ';

        db.query(query2, [link], (err2, results2) => {
            if (err2) {

                return res.status(500).json({ message: "Erorr" })

            }


            return res.status(200).json(results2)




        })


    } else {

        return res.status(401).json({ message: "Invalid Login" })
    }






















})
app.post("/Gettot", (req, res) => {
    const username = req.session.username
    const { link } = req.body
    const query = 'SELECT (username) as e FROM quizes WHERE link = ?';



    if (username) {
        const query2 = 'SELECT COUNT(id) as cou FROM questions  WHERE link = ?';

        db.query(query2, [link], (err2, results2) => {
            if (err2) {

                return res.status(500).json({ message: "Erorr" })

            }


            return res.status(200).json(results2)




        })
    } else {
        return res.status(401).json({ message: "Invalid User name" })
    }
























})


app.post("/GetAllQuizes", (req, res) => {
    const { username } = req.body





    const query2 = 'SELECT q.link , q.quizname FROM quizes q   WHERE q.username = ? ORDER BY id DESC';

    db.query(query2, [username], (err2, results2) => {
        if (err2) {

            return res.status(500).json({ message: "Erorr" })

        }


        return res.status(200).json(results2)




    })







})














app.post("/GetAllQuestionsD", (req, res) => {
    const username = req.session.username
    const { link } = req.body
    const query = 'SELECT (username) as e FROM quizes WHERE link = ?';

    if (username) {
        db.query(query, [link], (err, results) => {
            if (err) {
                return res.status(500).json({ message: err })

            }





            const query2 = `SELECT q.qno, q.id 
    FROM questions q 
 INNER JOIN quizes qq 
  ON q.link = qq.link
    WHERE q.link = ? AND
    q.completed = "no"

      AND qq.username = ?`;

            db.query(query2, [link, username], (err2, results2) => {
                if (err2) {

                    return res.status(500).json({ message: err2 })

                }


                return res.status(200).json(results2)




            })







        })

    } else {
        return res.status(401).json({ message: 'Invalid Logging' })
    }
















})




app.post("/GetAllQuestionsC", (req, res) => {
    const username = req.session.username
    const { link } = req.body
    const query = 'SELECT (username) as e FROM quizes WHERE link = ?';







    if ((username)) {
        const query2 = `SELECT q.qno, q.id 
    FROM questions q 
 INNER JOIN quizes qq 
  ON q.link = qq.link

    WHERE q.link = ?
    AND     q.completed = "yes"

        `;

        db.query(query2, [link], (err2, results2) => {
            if (err2) {

                return res.status(500).json({ message: err2 })

            }


            return res.status(200).json(results2)




        })


    } else {
        return res.status(401).json({ message: "Unauthorized" })
    }



















})



app.use('/uploads', express.static(path.join(__dirname, 'uploads')));













app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});