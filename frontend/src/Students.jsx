import React, { use, useEffect, useState } from 'react';
import axios, { Axios } from 'axios';
import {
    Box,
    Card,
    CardContent,
    Typography,
    Select,
    TextField,
    MenuItem,
    Autocomplete,
    Checkbox,
    FormControlLabel,
    Snackbar, Alert,
    InputLabel,
    FormControl,
    Container,
    Grid,
    Button,
    CircularProgress,
    styled,
    LinearProgress
} from '@mui/material';
import SchoolIcon from '@mui/icons-material/School';
import { useDarkMode } from './DarkmodeProvider';
import { Navigate, useNavigate, Link } from 'react-router-dom';
import { faL, fas } from '@fortawesome/free-solid-svg-icons';

const students = [
    { id: 1, name: 'Student 1', grade: 'A' },
    { id: 2, name: 'Student 2', grade: 'B' },
];



export default function Students() {
    const [filter, setFilter] = useState('all');
    const [quizes, setquizes] = useState([])
    const [selectedQizelink, setselectedQizelink] = useState([])
    const [students, setstudents] = useState([])
    const [takes, settakes] = useState([])
    const [SelectedQuiz, setSelectedQuiz] = useState('')
    const [grading, setgrading] = useState(false)
    const [AImarkingfordirect, setAImarkingfordirect] = useState(false)
    const { darkMode, setdarkMode } = useDarkMode()
    const [SelectedStudent, setSelectedStudent] = useState('')
    const [SelectedTerm, setSelectedTerm] = useState('')
    const [selectedQuizemarksmode, setselectedQuizemarksmode] = useState(0)
    const navigate = new useNavigate()

    const [totalmarks, settotalmarks] = useState(0)
    const [AlertMessage, setAlertMessage] = useState('')
    const [AlertSeverity, setAlertSeverity] = useState('success')
    const [Openalert, setOpenalert] = useState(false)
    const showAlert = (message, severity) => {
        setAlertMessage(message)
        setAlertSeverity(severity)
        setOpenalert(true)
    }


    const styledLink = styled(Link)({
        textDecoration: 'none',
        color: 'inherit',

    });


    useEffect(() => {


        fetch('http://localhost:5000/IsValidforleconly', {  // Node.js server endpoint
            method: 'POST',
            credentials: 'include',
            headers: {

                'Content-Type': 'application/json',
            },





        })
            .then(async (response3) => {



                //alert(response3.status)
                if (response3.status != 200) {

                    navigate('/')










                } else {

                    //alert("error1")
                }

            })


            .catch(err => {

                //alert("Request : " + err.message, "error");



            })

        fetch('http://localhost:5000/getquizes', {  // Node.js server endpoint
            method: 'POST',
            credentials: 'include',
            headers: {
                'Content-Type': 'application/json',
            },




        })
            .then(async (response) => {




                if (response.status == 200) {

                    const data = await response.json()

                    setquizes(data)
                    setSelectedQuiz(data[0])
                    setselectedQizelink(data[0].link)
                    setselectedQuizemarksmode(data[0].isminusmarks)
                    fetch('http://localhost:5000/getstudents', {  // Node.js server endpoint
                        method: 'POST',
                        credentials: 'include',
                        headers: {
                            'Content-Type': 'application/json',
                        },
                        body: JSON.stringify({


                            link: data[0].link,


                        })




                    })
                        .then(async (response2) => {





                            if (response2.status == 200) {

                                const data2 = await response2.json()

                                setstudents(data2)
                                setSelectedStudent(data2[0])


                                fetch('http://localhost:5000/getterms', {  // Node.js server endpoint
                                    method: 'POST',
                                    credentials: 'include',
                                    headers: {

                                        'Content-Type': 'application/json',
                                    },

                                    body: JSON.stringify({


                                        link: data[0].link,
                                        username: data2[0].username


                                    })



                                })
                                    .then(async (response3) => {




                                        if (response3.status == 200) {

                                            const data3 = await response3.json()

                                            settakes(data3)
                                            setSelectedTerm(data3[0])





                                        } else {

                                            //alert("error1")
                                        }

                                    })


                                    .catch(err => {

                                        //alert("Request : " + err.message, "error");



                                    })



                            } else {

                                //alert("error2")
                            }

                        })


                        .catch(err => {

                            //alert("Request : " + err.message, "error");



                        })



                } else {

                    //alert("error")
                }

            })


            .catch(err => {

                //alert("Request : " + err.message, "error");



            })













    }, [])


    function recall2(para) {











        fetch('http://localhost:5000/getstudents', {  // Node.js server endpoint
            method: 'POST',
            credentials: 'include',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({


                link: selectedQizelink,


            })




        })
            .then(async (response2) => {





                if (response2.status == 200) {

                    const data2 = await response2.json()




                    fetch('http://localhost:5000/getterms', {  // Node.js server endpoint
                        method: 'POST',
                        credentials: 'include',
                        headers: {

                            'Content-Type': 'application/json',
                        },

                        body: JSON.stringify({


                            link: selectedQizelink,
                            username: para


                        })



                    })
                        .then(async (response3) => {


                            //alert(response3.status)

                            if (response3.status == 200) {

                                const data3 = await response3.json()

                                settakes(data3)
                                setSelectedTerm(data3[0])





                            } else {

                                //alert("error1")
                            }

                        })


                        .catch(err => {

                            //alert("Request : " + err.message, "error");



                        })



                } else {

                    //alert("error2")
                }

            })


            .catch(err => {

                //alert("Request : " + err.message, "error");



            })

















    }


    function viewrepoert() {

    }



    function grade() {

        let totalpoints = 0;



        setgrading(true)
        if (AImarkingfordirect) {

            const aista = document.getElementById('aista')
            fetch('http://localhost:5000/getAllQnadty', {  // Node.js server endpoint

                method: 'POST',
                credentials: 'include', // ✅ Send session cookie,
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    link: selectedQizelink,


                }),



            })
                .then(async (response) => {
                    const sta = response.status
                    const data = await response.json()


                    if (sta == 200) {
                        showAlert("success", "success")



                        fetch('http://localhost:5000/getAllstuans', {  // Node.js server endpoint

                            method: 'POST',
                            credentials: 'include', // ✅ Send session cookie,
                            headers: {
                                'Content-Type': 'application/json',
                            },
                            body: JSON.stringify({
                                link: selectedQizelink,
                                term: SelectedTerm.term,
                                username2: SelectedStudent.username

                            }),



                        })
                            .then(async (response2) => {
                                const sta2 = response2.status
                                const data2 = await response2.json()


                                if (sta2 == 200) {


                                    const marks = Array.from({ length: data.length }, (_, i) => ({
                                        qno: i + 1,
                                        marks: null,
                                        sta: null
                                    }))



                                    for (let ind2 = 0; ind2 < data.length; ind2++) {

                                        totalpoints += Number(data[ind2].points)
   
                                   
                                            let ind = data2.findIndex((item) => item.qno == Number(data[ind2].qno))

                                            if (ind != -1) {
                                               
                                            

                                            const element = data[ind2];
                                            const answer = data2[ind];




                                            if (element.type === 3) {


                                                try {
                                                    aista.textContent = `Checking Answer for qno : ${element.qno}`;

                                                    const response = await fetch('http://localhost:5050/checkdirans', {
                                                        method: 'POST',
                                                        headers: { 'Content-Type': 'application/json' },
                                                        body: JSON.stringify({
                                                            studentAns: answer.ans,
                                                            correctAns: element.correctAns,
                                                            question: element.question,
                                                            points: element.points
                                                        })
                                                    });

                                                    if (!response.ok) throw new Error(`Grading API failed for qno ${element.qno}`);

                                                    const zs = await response.json();

                                                    marks[ind] = {
                                                        qno: answer.qno,
                                                        marks: Number(zs.marks),
                                                        sta: zs.comment
                                                    };

                                                    aista.textContent = `The Question ${element.qno} has been graded ${zs.marks} with comment ${zs.comment}`;
                                                } catch (err) {
                                                    console.error("Error grading type 3 question:", err);
                                                    showAlert(`Grading failed for qno ${element.qno}: ${err.message}`, "error");
                                                    marks[ind] = {
                                                        qno: answer.qno,
                                                        marks: 0,
                                                        sta: "Error during grading"
                                                    };
                                                }
                                            } else if (element.type === 0 || element.type === 2) {
                                                const isCorrect = JSON.parse(element.correctAns).includes(Number(answer.ans));
                                                marks[ind] = {
                                                    qno: answer.qno,
                                                    marks: isCorrect ? element.points : 0,
                                                    sta: null
                                                };
                                            } else if (element.type === 1) {
                                                const correctAns = JSON.parse(element.correctAns);
                                                const studentAns = JSON.parse(answer.ans);
                                                const matched = correctAns.filter(x => studentAns.includes(x)).length;
                                                const unmatched = (studentAns).filter(x => !((correctAns).includes(x))).length;;
                                                const tar = matched - unmatched;
                                                const finalmarks = selectedQuizemarksmode == 0
                                                    ? (tar < 0 ? 0 : (tar / correctAns.length) * element.points)
                                                    : (tar / correctAns.length) * element.points;

                                                marks[ind] = {
                                                    qno: answer.qno,
                                                    marks: Number(finalmarks.toFixed(2)),
                                                    sta: null
                                                };
                                            }

                                        }
                                        
                                    }

                                    let perufiyedmarks = marks.filter((item) => item.marks != null)




                                    try {


                                        await axios.post("http://localhost:5000/upload-marks",
                                            {
                                                quizData: perufiyedmarks,
                                                link: selectedQizelink,
                                                term: SelectedTerm.term,
                                                username2: SelectedStudent.username
                                            }
                                        )


                                        await axios.post("http://localhost:5000/updatemarks",
                                            {
                                                marks: perufiyedmarks.reduce((sum, item) => sum + item.marks, 0),
                                                link: selectedQizelink,
                                                term: SelectedTerm.term,

                                                totalmarks: totalpoints,
                                                username2: SelectedStudent.username
                                            }
                                        )
                                        setgrading(false)
                                        showAlert("Saved", "success")


                                        settotalmarks(totalpoints)
                                        fetch('http://localhost:5000/getterms', {  // Node.js server endpoint
                                            method: 'POST',
                                            credentials: 'include',
                                            headers: {

                                                'Content-Type': 'application/json',
                                            },

                                            body: JSON.stringify({


                                                link: selectedQizelink,
                                                username: SelectedStudent.username


                                            })



                                        })
                                            .then(async (response3) => {




                                                if (response3.status == 200) {

                                                    const data3 = await response3.json()

                                                    settakes(data3)
                                                    setSelectedTerm(data3[0])






                                                } else {

                                                    //alert("error1")
                                                }

                                            })


                                            .catch(err => {

                                                //alert("Request : " + err.message, "error");



                                            })

                                    } catch (error) {

                                        showAlert(error.message, "error")
                                        setgrading(false)
                                    }

















                                } else {
                                    showAlert("Error", "error")
                                    setgrading(false)
                                }
                            })


                            .catch(err => {

                                showAlert("Request failed7: " + err.message, "error");
                                setgrading(false)

                            })






                    } else {
                        showAlert("Error", "error")
                        setgrading(false)
                    }
                })


                .catch(err => {

                    showAlert("Request failed7: " + err.message, "error");
                    setgrading(false)

                })







        } else {

            fetch('http://localhost:5000/getAllQnadty', {  // Node.js server endpoint

                method: 'POST',
                credentials: 'include', // ✅ Send session cookie,
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    link: selectedQizelink,


                }),



            })
                .then(async (response) => {
                    const sta = response.status
                    const data = await response.json()


                    if (sta == 200) {




                        fetch('http://localhost:5000/getAllstuans', {  // Node.js server endpoint

                            method: 'POST',
                            credentials: 'include', // ✅ Send session cookie,
                            headers: {
                                'Content-Type': 'application/json',
                            },
                            body: JSON.stringify({
                                link: selectedQizelink,
                                term: SelectedTerm.term,
                                username2: SelectedStudent.username

                            }),



                        })
                            .then(async (response2) => {
                                const sta2 = response2.status
                                const data2 = await response2.json()


                                if (sta2 == 200) {


                                    const marks = Array.from({ length: data.length }, (_, i) => ({
                                        qno: i + 1,
                                        marks: null
                                    }))


                                    data.forEach((element, ind2) => {

                                        let ind = [data2.findIndex((item) => item.qno == Number(element.qno))]
                                        totalpoints += Number(element.points)

                                        if (ind == -1) {
                                            return
                                        }















                                        if (element.type == 3) {
                                            if (data2[ind] && data2[ind].ans == element.correctAns) {

                                                marks[ind].marks = element.points
                                                marks[ind].qno = data2[ind].qno


                                            } else {

                                                if (data2[ind]) {
                                                    marks[ind].marks = 0
                                                    marks[ind].qno = data2[ind].qno
                                                }

                                            }

                                        }




                                        if (element.type == 0 || element.type == 2) {






                                            if (JSON.parse(element.correctAns).includes(Number(data2[ind].ans))) {

                                                marks[ind].marks = element.points
                                                marks[ind].qno = data2[ind].qno


                                            } else {


                                                marks[ind].marks = 0

                                                marks[ind].qno = data2[ind].qno
                                            }



                                        }





                                        if (element.type == 1) {

                                            const count = JSON.parse(element.correctAns).filter(x => JSON.parse(data2[ind].ans).includes(x)).length;

                                            let unmacthed = JSON.parse(data2[ind].ans).filter(x => !(JSON.parse(element.correctAns).includes(x))).length;

                                            let tar = (count - unmacthed)





                                            let finalmarks = selectedQuizemarksmode == 0 ? tar < 0 ? 0 : ((tar) / JSON.parse(element.correctAns).length) * element.points : ((tar) / JSON.parse(element.correctAns).length) * element.points
                                            marks[ind].marks = finalmarks
                                            marks[ind].qno = data2[ind].qno






                                        }










                                    });


                                    let perufiyedmarks = marks.filter((item) => item.marks != null)


                                    try {


                                        await axios.post("http://localhost:5000/upload-marks",
                                            {
                                                quizData: perufiyedmarks,
                                                link: selectedQizelink,
                                                term: SelectedTerm.term,
                                                username2: SelectedStudent.username
                                            }
                                        )


                                        await axios.post("http://localhost:5000/updatemarks",
                                            {
                                                marks: perufiyedmarks.reduce((sum, item) => sum + item.marks, 0),
                                                link: selectedQizelink,
                                                term: SelectedTerm.term,
                                                totalmarks: totalpoints,
                                                username2: SelectedStudent.username
                                            }
                                        )
                                        showAlert("Saved", "success")
                                        setgrading(false)
                                        settotalmarks(totalpoints)
                                        fetch('http://localhost:5000/getterms', {  // Node.js server endpoint
                                            method: 'POST',
                                            credentials: 'include',
                                            headers: {

                                                'Content-Type': 'application/json',
                                            },

                                            body: JSON.stringify({


                                                link: selectedQizelink,
                                                username: SelectedStudent.username


                                            })



                                        })
                                            .then(async (response3) => {




                                                if (response3.status == 200) {

                                                    const data3 = await response3.json()

                                                    settakes(data3)
                                                    setSelectedTerm(data3[0])





                                                } else {

                                                    //alert("error1")
                                                }

                                            })


                                            .catch(err => {

                                                //alert("Request : " + err.message, "error");



                                            })

                                    } catch (error) {

                                        showAlert(error.message, "error")
                                        setgrading(false)
                                    }

















                                } else {
                                    showAlert("Error", "error")
                                    setgrading(false)
                                }
                            })


                            .catch(err => {

                                showAlert("Request failed7: " + err.message, "error");
                                setgrading(false)

                            })






                    } else {
                        showAlert("Error", "error")
                        setgrading(false)
                    }
                })


                .catch(err => {

                    showAlert("Request failed7: " + err.message, "error");
                    setgrading(false)

                })

        }




    }



    function recall(para) {











        fetch('http://localhost:5000/getstudents', {  // Node.js server endpoint
            method: 'POST',
            credentials: 'include',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({


                link: para,


            })




        })
            .then(async (response2) => {





                if (response2.status == 200) {

                    const data2 = await response2.json()

                    setstudents(data2)
                    setSelectedStudent(data2[0])


                    fetch('http://localhost:5000/getterms', {  // Node.js server endpoint
                        method: 'POST',
                        credentials: 'include',
                        headers: {

                            'Content-Type': 'application/json',
                        },

                        body: JSON.stringify({


                            link: para,
                            username: data2[0].username


                        })



                    })
                        .then(async (response3) => {




                            if (response3.status == 200) {

                                const data3 = await response3.json()

                                settakes(data3)
                                setSelectedTerm(data3[0])





                            } else {

                                //alert("error1222")
                            }

                        })


                        .catch(err => {

                            //alert("Request : " + err.message, "error");



                        })



                } else {

                    //alert("error2")
                }

            })


            .catch(err => {

                //alert("Request : " + err.message, "error");



            })

















    }

    const handleChange = (event) => {
        setFilter(event.target.value);
    };

    const filteredStudents =
        filter === 'all' ? students : students.filter((s) => s.name === filter);

    return (
        <Container maxWidth="sm" sx={{ mt: 4 }}>
            <FormControl fullWidth>

                <Autocomplete
                    options={quizes}

                    value={SelectedQuiz}
                    getOptionLabel={(option) => String(option.quizname)}
                    onChange={(event, newValue) => {


                        setSelectedQuiz(newValue)
                        if (newValue) {
                            const quizLink = newValue.link; // ← Get the link here
                            setselectedQizelink(quizLink)
                            setselectedQuizemarksmode(newValue.isminusmarks)
                            recall(quizLink);               // ← Use it however you need
                        }
                    }}
                    renderInput={(params) => (
                        <TextField {...params} label="Select Quiz" variant="outlined" />
                    )}
                />


                <Autocomplete
                    options={students}
                    value={SelectedStudent}
                    getOptionLabel={(option) => String(option.username)}
                    onChange={(event, newValue) => {

                        setSelectedStudent(newValue)

                        if (newValue) {

                            recall2(newValue.username)

                        }
                    }
                    }
                    renderInput={(params) => (
                        <TextField {...params} label="Select Student" variant="outlined" />
                    )}
                />

                <Autocomplete
                    options={takes}
                    value={SelectedTerm}
                    getOptionLabel={(option) => String(option.term)}
                    onChange={(event, newValue) => setSelectedTerm(newValue)}
                    renderInput={(params) => (
                        <TextField {...params} label="Select Term" variant="outlined" />
                    )}
                />
            </FormControl>

            <Grid container spacing={2} sx={{ mt: 2, width: '100%' }}>
                {takes.filter((y) => y.term == SelectedTerm.term).map((student) => (
                    <Grid item xs={12} sm={6} key={student.id}>
                        <Card sx={{ display: 'flex', alignItems: 'center', p: 2, borderRadius: 3 }}>
                            <SchoolIcon sx={{ fontSize: 40, mr: 2, color: 'primary.main' }} />
                            <CardContent sx={{ padding: 0 }}>
                                <Typography variant="h6">Date {student.dt}</Typography>
                                <Typography variant="h6">end time{student.et}</Typography>
                                <Typography sx={{ color: student.marks == "" || student.marks == null ? 'red' : 'green' }} variant="body2" color="text.secondary">
                                    <FormControlLabel sx={{ mt: 0, width: '100%' }}

                                        control={<Checkbox />}


                                        onChange={(e) => setAImarkingfordirect(e.target.checked)}
                                        checked={AImarkingfordirect}
                                        label={<Typography sx={{ width: '100%', color: darkMode ? 'white' : 'black' }}>Let AI correct the Direct Answers</Typography>}

                                    />
                                    Grade: {student.marks == "" || student.marks == null ? "Not graded !" : ((student.marks))}

                                </Typography>
                                <Typography>Mark view</Typography>
                                <LinearProgress variant='determinate' value={(student.marks / student.totalmarks) * 100} />
                                <Typography sx={{ color: student.totalmarks == "" || student.totalmarks == null ? 'red' : 'green' }} variant="body2" color="text.secondary">Total Marks : {student.totalmarks}</Typography>
                                <Button disabled={grading} startIcon={grading ? <CircularProgress sx={{ color: 'blue' }} /> : ''} onClick={() => grade()} variant='contained'> {grading ? 'Grading' : (student.totalmarks == "" || student.totalmarks == null) ? 'Grade this' : 'Regrade this'}</Button>
                                <Box sx={{ display: AImarkingfordirect ? 'block' : 'none', mt: 1 }}>
                                    <Typography>AI console</Typography>
                                    <label id='aista'>--</label>
                                </Box>
                                <Box>
                                    <Button component={styledLink} to={`/lec/viewprogress?student=${SelectedStudent.username}&term=${SelectedTerm.term}&quiz=${selectedQizelink}`} sx={{ mt: 1 }} disabled={grading} startIcon={grading ? <CircularProgress sx={{ color: 'blue' }} /> : ''} onClick={() => viewrepoert()} variant='contained'>view progress</Button>
                                </Box>


                            </CardContent>
                        </Card>
                    </Grid>
                ))}
                {filteredStudents.length === 0 && (
                    <Typography sx={{ mt: 2 }} color="text.secondary">
                        No students found.
                    </Typography>
                )}
            </Grid>
            <Snackbar open={Openalert} autoHideDuration={6000} onClose={() => setOpenalert(false)}>
                <Alert onClose={() => setOpenalert(true)} severity={AlertSeverity} sx={{ width: '100%' }}>
                    {AlertMessage}
                </Alert>

            </Snackbar>
        </Container>

    );
}
