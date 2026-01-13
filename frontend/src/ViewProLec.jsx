import React, { useEffect, useRef, useCallback } from "react";
import axios from "axios";
import Lightbox from "yet-another-react-lightbox";
import { SeesionContextsele, useSeesionContext } from "./SeesionContext";
import { useQue } from "./QuestionSelectionContext";
import "yet-another-react-lightbox/styles.css";
import PerfectScrollbar from 'react-perfect-scrollbar'
import { FaArrowLeft, FaArrowRight } from 'react-icons/fa';
import { Box, Button, AppBar, IconButton, Container, FormControlLabel, RadioGroup, Snackbar, Alert, TextField, Menu, ListItem, CircularProgress, Tooltip, Avatar, styled, MenuItem, Typography, Drawer, Checkbox, Radio, LinearProgress, Dialog, DialogTitle, DialogContent, DialogActions, Divider } from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import { faFileUpload } from "@fortawesome/free-solid-svg-icons";
import { useQtot } from "./Qtot";
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';
import { BrowserRouter as Router, Route, Routes, Link, useParams, useNavigate, useLocation } from 'react-router-dom';
import { useUerst } from "./UserstContext";
import Select from "@mui/material/Select";
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import { useDqquestions } from "./DQContext ";
import Stack from "@mui/joy/Stack";
import { useCqquestions } from "./CQContext";
import { useState } from "react";
import SvgIcon from '@mui/material/SvgIcon';


import ReactMarkdown from 'react-markdown'
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter'
import { oneDark } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { useLin } from "./ULprovider";

import { useUername } from "./UsernameContext";
import CloseIcon from '@mui/icons-material/Close';


import { useTitltes, TitleProvider } from "./TitleProvider";
import DesChat from "./DesChat";

import SettingsPage from "./Setting";
import { useDarkMode } from "./DarkmodeProvider";
import "./Styles.css";

import { DarkmodeProvider } from "./DarkmodeProvider";
import { indigo } from "@mui/material/colors";
import { useGlink } from "./GLink";
import { useSelectedLecturing } from "./SelectedLectureingContext";
import { Task } from "@mui/icons-material";
const styledLink = styled(Link)({
    textDecoration: 'none',
    color: 'inherit',

});

const students = [
    { id: 1, name: 'Student 1', grade: 'A' },
    { id: 2, name: 'Student 2', grade: 'B' },
];



export default function ViewProLec() {


    const location = useLocation()
    const param = new URLSearchParams(location.search)
    const student = param.get('student');
    const term = param.get('term');
    const quiz = param.get('quiz');
















    const [isCorrect, setisCorrect] = useState(true)

    const [correctAnswer, setcorrectAnswer] = useState('abc')
    const [comment, setcomment] = useState('abc')

    const [repointscom, setrepointscom] = useState('')
    const [repoints, setrepoints] = useState(0)


    const user = useState(null)
    const { tot } = useQtot()
    const { queno, setqueno } = useQue()
    const { ulpast, setulpast } = useLin()
    const [openslidebar, setopenslidebar] = useState(true);
    const drawerWidth = 280
    const { drq, setdrq } = useDqquestions()
    const { Titles } = useTitltes()
    const [UploadPercentage, setUploadPercentage] = useState(0)
    const { userst } = useUerst()
    const saveTimeout = useRef(null);
    const [qpoints, setqpoints] = useState(0)
    const navigate = useNavigate()
    const [creditionals, setcreditionals] = useState(true)
    const [selectedCountry, setselectedCountry] = useState("United States")
    const [answers, setanswers] = useState([])
    const [accesslink, setaccesslink] = useState('')
    const { username, setusername } = useUername()
    const [apoints, setapoints] = useState(0)

    const [openimageview, setopenimageview] = useState(false)
    const [imageviewwhat, setimageviewwhat] = useState('')
    const [answersbyuser, setanswersbyuser] = useState([])

    const [anchorEl, setAnchorEl] = useState(null);
    const [text, setText] = useState('');

    const [accesslinkgive, setacceeslinkgive] = useState('')
    const [mainans, setmainans] = useState('')
    const [mainImg, setmainImg] = useState('')
    const [mainimg, setmainimg] = useState('')
    const { QId } = useParams()
    const [selectedtypes2, setselectedtypes2] = useState(0)
    const [totalpoints, settotalpoints] = useState(0)
    const [Openimgviewer, setOpenimgviewer] = useState(false)
    const [Qno, setQno] = useState(1)
    const [picans, setpicans] = useState([])
    const [dirimg, setdirimg] = useState("")
    const [quizdata, setquizdata] = useState([])
    const [summary, setsummary] = useState('');
    const { cmq, setcmq } = useCqquestions()
    const [dirans, setdirans] = useState('')
    const [takesdata, settakesdata] = useState([])
    const [title, setTitle] = useState('Summerizer');
    const [mainloading, setmainloading] = useState(false)
    const [stupic, setstupic] = useState('')
    const [open, setOpen] = useState(false)
    const [blibker, setblibker] = useState(false);
    const [selectedtypes, setselectedtypes] = useState(0)
    const [totq, settotq] = useState(0)
    const userprofileMenu = Boolean(anchorEl)
    const [dg, setdg] = useState(false)
    const [accesstype, setaccesstype] = useState(0)
    const gb = useRef(null)
    const { sessionsta, setsessionsta } = useSeesionContext()
    const [summerizing, setsummerizing] = useState(false);
    const [inputtext, setinputtext] = useState('');
    const [options, setoptions] = useState([])
    const { darkMode, setDarkMode } = useDarkMode();
    const [multichoice, setmultichoice] = useState(0)
    const [catlistselected, setcatlistselected] = useState(0)

    const { selectedLecturing } = useSelectedLecturing()
    const [AlertMessage, setAlertMessage] = useState('')
    const [AlertSeverity, setAlertSeverity] = useState('success')
    const [w, setw] = useState([])
    const [Openalert, setOpenalert] = useState(false)


    const { glink } = useGlink()

    const leadingZeroFormatter = new Intl.NumberFormat(undefined, { minimumIntegerDigits: 2, });
    const formatDuration = (time) => { const seconds = Math.floor(time % 60); const minutes = Math.floor(time / 60) % 60; const hours = Math.floor(time / 3600); if (hours === 0) { return `${minutes}:${leadingZeroFormatter.format(seconds)}`; } else { return `${hours}:${leadingZeroFormatter.format(minutes)}:${leadingZeroFormatter.format(seconds)}`; } };
    function caluclatetime(et) {

        const [etHours, etMinutes, etSeconds] = et.split(":").map(Number);
        const now = new Date();
        const endTime = new Date();
        endTime.setHours(etHours, etMinutes, etSeconds, 0)
        const diffMs = (endTime - now) / 1000;

        // Convert to readable format
        if (diffMs > 0) {


            return diffMs;
        } else {
            return 0
        }



    }

        const MarkdownCodeRenderer = ({ content }) => {
            return (
                <ReactMarkdown
                    children={content}
                    components={{
                        code({ node, inline, className, children, ...props }) {
                            const match = /language-(\w+)/.exec(className || '');
                            return !inline && match ? (
                                <SyntaxHighlighter
                                    style={oneDark}
                                    language={match[1]}
                                    PreTag="div"
                                    {...props}
                                >
                                    {String(children).replace(/\n$/, '')}
                                </SyntaxHighlighter>
                            ) : (
                                <code className={className} {...props}>
                                    {children}
                                </code>
                            );
                        }
                    }}
                />
            );
        };


    useEffect(() => {

        setqueno(1)


        fetch('http://localhost:5000/autorizing1', {  // Node.js server endpoint
            method: 'POST',
            credentials: 'include',
            headers: {

                'Content-Type': 'application/json',
            },

            body: JSON.stringify({


                link: quiz,
                username2: student,
                term: term,




            })



        })
            .then(async (response3) => {



                alert(response3.status)

                if (response3.status == 200) {




                } else {

                    navigate('/')

                    ////alert(("error1")
                }

            })


            .catch(err => {

                ////alert(("Request : " + err.message, "error");



            })


        fetch('http://localhost:5000/gettotot', {  // Node.js server endpoint
            method: 'POST',
            credentials: 'include',
            headers: {

                'Content-Type': 'application/json',
            },

            body: JSON.stringify({


                link: quiz,
                username2: student,
                term: term,




            })



        })
            .then(async (response3) => {

                //alert((response3.status)




                if (response3.status == 200) {



                    const data = await response3.json()
                    settotq(Number(data.total))




                } else {


                    ////alert(("error1")
                }

            })


            .catch(err => {

                ////alert(("Request : " + err.message, "error");






            })



        fetch('http://localhost:5000/gettototpoints', {  // Node.js server endpoint
            method: 'POST',
            credentials: 'include',
            headers: {

                'Content-Type': 'application/json',
            },

            body: JSON.stringify({


                link: quiz,
                username2: student,
                term: term,




            })



        })
            .then(async (response3) => {

                //alert((response3.status)




                if (response3.status == 200) {



                    const data = await response3.json()
                    settotq(Number(data.total))




                } else {



                    ////alert(("error1")
                }

            })


            .catch(err => {

                ////alert(("Request : " + err.message, "error");



            })










    }, [])








    async function regrade() {


        if (repoints > qpoints || repoints == "") {

            showAlert("Points should be valueable", "warning")
            return
        }


        let subtotal = (Number(totq) - Number(apoints)) + Number(repoints)




        await axios.post("http://localhost:5000/updatemarks2",
            {

                link: quiz,
                term: term,
                comment: repointscom,
                qno: queno,

                points: repoints,
                username2: student
            }
        )


        await axios.post("http://localhost:5000/updatemarks22",
            {
                marks: subtotal,
                link: quiz,
                term: term,



                username2: student
            }
        )


        showAlert("Saved", "success")
        setapoints(repoints)



    }



    useEffect(() => {
        const timer = document.getElementById('timer')

        let functiontimer
        let cv = ""

        if (QId != "") {



            setdg(true)




            fetch('http://localhost:5000/GetAllquizdata2', {  // Node.js server endpoint
                method: 'POST',
                credentials: 'include',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({


                    link: quiz,
                    username: student


                })



            })
                .then(async (response) => {



                    if (response.status == 200) {


                        const data = await response.json()
                        setquizdata(data[0])
                        if (data[0].accesstype == 1) {
                            setaccesslink(data[0].accesslink)

                        } else {
                            setaccesslink('')
                        }




                    } else {

                        showAlert("Invalid", "error");
                    }

                })


                .catch(err => {

                    showAlert("Request : " + err.message, "error");



                })


            fetch('http://localhost:5000/gettakeinformationj', {  // Node.js server endpoint
                method: 'POST',
                credentials: 'include',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({


                    link: quiz,
                    username: student

                })



            })
                .then(async (respone) => {


                    const data = await respone.json()




                    if (respone.status == 200) {

                        settotalpoints(Number(data[0].totalmarks))



                    } else {
                        showAlert("Invalid", "error")
                    }


                })


                .catch(err => {

                    showAlert("Request : " + err.message, "error");


                })















        }







        return (clearTimeout(functiontimer))



    }, [QId])





    function comparedates(d1) {
        const today = new Date();
        today.setHours(0, 0, 0, 0); // remove time
        const [day, month, year] = d1.split("/");
        const inputDate = new Date(`${year}-${month}-${day}`); // YYYY-MM-DD format is safe
        inputDate.setHours(0, 0, 0, 0)



        if (inputDate < today) {
            return "old"
        } else if (inputDate < today) {
            return "new"
        } else {
            return "now"
        }



    }


    function comparetimes(time) {
        const today = new Date();
        const [h, m, s] = time.split(':').map(Number)

        const targettime = new Date()
        targettime.setHours(h, m, s)



        if (targettime.getTime() < today.getTime()) {
            return "old"
        } else if (targettime.getTime() > today.getTime()) {
            return "new"
        } else {
            return "now"
        }



    }





    useEffect(() => {




        fetch('http://localhost:5000/Getnextqno', {  // Node.js server endpoint
            method: 'POST',
            credentials: 'include',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({

                link: quiz,
                take: takesdata.length == 0 ? 1 : takesdata[0].term

            })



        })
            .then(async (response) => {


                const data = await response.json()


                if (response.status == 200) {


                    if (data.length != 0) {
                        setqueno(data[0].qno + 1)
                    } else {
                        fetch('http://localhost:5000/GetAllQuestionsC', {  // Node.js server endpoint
                            method: 'POST',
                            credentials: 'include',
                            headers: {
                                'Content-Type': 'application/json',
                            },
                            body: JSON.stringify({

                                link: quiz,

                            })



                        })
                            .then(async (response) => {


                                const data = await response.json()

                                if (response.statusText == 200) {
                                    setqueno(data[0].qno)
                                }

                            })


                            .catch(err => {

                                showAlert("Request failedsss2: " + err.message, "error");


                            })

                    }


                }

            })


            .catch(err => {

                showAlert("Request failedsss2: " + err.message, "error");


            })
    }, [QId])


    const showAlert = (message, severity) => {
        setAlertMessage(message)
        setAlertSeverity(severity)
        setOpenalert(true)
    }






    const viewimage = (para) => {

        setimageviewwhat(para)
        setopenimageview(true)
    }

    const changetheanss = (e, e2) => {



        setanswersbyuser((prev) => {
            const updated = [...prev]
            if (e) {
                updated.push(e2)
            } else {
                updated.splice(updated.indexOf(e2), 1)
            }




            return updated

        })

    }




    useEffect(() => {




        fetch('http://localhost:5000/GetAllQuestionsC', {  // Node.js server endpoint
            method: 'POST',
            credentials: 'include',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({

                link: quiz,

            })



        })
            .then(async (response) => {
                const sta = response.status

                const data = await response.json()
                if (sta == 200) {

                    console.log(data)
                    setcmq(data)


                } else {

                    showAlert("Invalid user Please login", "warning")
                    setcmq([])
                    navigate("/login")


                }

            })


            .catch(err => {

                showAlert("Request ssssss: " + err.message, "error");

            })



    }, [QId, username])


    useEffect(() => {



        setanswersbyuser([])
        setdirans("")



        setmultichoice(0)

        setmainloading(true)

        fetch('http://localhost:5000/GetAll', {  // Node.js server endpoint
            method: 'POST',
            credentials: 'include',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({


                link: quiz,
                qno: queno,

            })



        })
            .then(response => response.json())

            .then(data => {

                if (data) {




                    setmainans(data[0].question)
                    setqpoints(data[0].points)


                    setcatlistselected(data[0].type)

                    if (data[0].type == 3) {
                        setcorrectAnswer(data[0].correctAns)
                    } else {
                        let arr = ""
                        JSON.parse(data[0].correctAns).forEach((element, ind) => {
                            if (ind == 0) {
                                arr += `${(JSON.parse(data[0].answers)[element])}`
                            } else {
                                arr += `, ${(JSON.parse(data[0].answers)[element])}`
                            }

                            setcorrectAnswer(arr)
                            setw((data[0].correctAns))



                        });

                    }
                    if (data[0].type != 3) {
                        setanswers(JSON.parse(data[0].answers))


                    } else {
                        setanswers([])
                    }






                    setpicans(JSON.parse(data[0].pic_ans))


                }

                setmainloading(false)



                fetch('http://localhost:5000/Getans2', {  // Node.js server endpoint
                    method: 'POST',
                    credentials: 'include',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({


                        link: quiz,
                        username: student,
                        qno: queno,
                        term: term

                    })



                })
                    .then(async (responsef) => {




                        if (responsef.status == 200) {
                            const ddd = await responsef.json()


                            if (ddd.length > 0) {

                                setapoints(ddd[0].mkarks)


                                if (data[0].type == 0 || data[0].type == 2) {
                                    //alert(("nd")
                                    setmultichoice(ddd[0].ans)
                                } else if (data[0].type == 3) {
                                    setdirans(ddd[0].ans)

                                } else if (data[0].type == 1) {
                                    setanswersbyuser((ddd[0].ans))
                                }


                                if (data[0].type == 4) {

                                    setstupic(ddd[0].stupic)
                                }else{
                                            setstupic('')
                                }

                                setcomment(ddd[0].sta)



                            } else {
                                setapoints(0)
                                setmultichoice(null)
                                setanswersbyuser([])

                            }




                        }






                    })


                    .catch(err => {

                        showAlert(err, "error")
                    })


            })
            .catch(err => {

                showAlert("Request ssssssssssssss: " + err.message, "error");


                setmainloading(false)
            })

        setcomment('')
        setrepoints(0)














    }, [queno, QId, username])











    return (

        <Box sx={{ mt: 1, p: 1 }}>

            <LinearProgress style={{ display: mainloading ? "block" : 'none' }} />
            <Box >
                <Typography style={{ textAlign: 'center' }}>Points {totq.toFixed(2)}/{totalpoints.toFixed(2)}</Typography>
                <LinearProgress variant="determinate" value={(totq.toFixed(2) / totalpoints.toFixed(2)) * 100} sx={{ height: '15px', borderRadius: '.7rem' }} />
            </Box>

            {
                1 ? (
                    <Box sx={{ mt: .3, p: 1, gap: 1, overflowY: 'scroll', maxHeight: '730px' }}>


                        <Box sx={{ mt: .3, p: 1, gap: 1 }}>
                            <Typography>Question :{queno}</Typography>
                            <Typography><MarkdownCodeRenderer  content={mainans}/></Typography>

                    


                            <Box sx={{ display: (mainImg == "" || mainImg == null) ? 'none' : 'block', mt: 2, width: "100%", alignContent: 'center', justifyContent: 'center', alignItems: 'center', justifyItems: 'center' }}>

                                <img onClick={() => viewimage(`http://localhost:5000/${mainImg}`)} style={{ width: "150px", height: "100px", borderRadius: '.8rem' }} src={`http://localhost:5000/${mainImg}`} alt="mainimg" />

                            </Box>







                            <Box sx={{ display: 'flex', flexDirection: 'row', gap: 0, mt: .2 }}>

                            </Box>

                            <Box sx={{ mt: 2, display: catlistselected == 3 ? 'none' : 'flex', flexDirection: 'column' }}>
                                <Typography sx={{ mb: 1, fontWeight: 'bolder' }} >Enter the Answer Choice</Typography>

                                {

                                    catlistselected == 1 ?
                                        (
                                            answers.map((val, ind) => (
                                                <>
                                                    <Box
                                                        sx={{
                                                            display: 'flex',
                                                            alignItems: 'center',
                                                            justifyContent: 'space-between',
                                                            p: 1,

                                                            borderRadius: '8px',
                                                            mb: 2,
                                                            flexWrap: 'wrap'
                                                        }}
                                                    >
                                                        <FormControlLabel

                                                            disabled
                                                            sx={{ flex: 1, minWidth: '250px', bgcolor: w.includes(ind) ? 'green' : answersbyuser.includes(ind) ? 'red' : '' }}
                                                            control={<Checkbox />}

                                                            checked={answersbyuser.includes(ind)}
                                                            onChange={(e) => changetheanss(e.target.checked, ind)}

                                                            label={
                                                                <Typography sx={{ wordBreak: 'break-word' }}>
                                                                    {val}
                                                                </Typography>
                                                            }
                                                        />

                                                        {picans[ind] && (
                                                            <Box sx={{ ml: 2 }}>
                                                                <img
                                                                    onClick={() => viewimage(`http://localhost:5000/${picans[ind]}`)}
                                                                    style={{
                                                                        width: "150px",
                                                                        height: "100px",
                                                                        borderRadius: '.8rem',
                                                                        cursor: 'pointer',
                                                                        objectFit: 'cover'
                                                                    }}
                                                                    src={`http://localhost:5000/${picans[ind]}`}
                                                                    alt={`Option ${ind}`}
                                                                />
                                                            </Box>
                                                        )}
                                                    </Box>
                                                    <Divider />
                                                </>




                                            ))
                                        ) : catlistselected == 0 ? (
                                            answers.map((val, ind) => (
                                                <>
                                                    <Box
                                                        sx={{
                                                            display: 'flex',
                                                            alignItems: 'center',
                                                            justifyContent: 'space-between',
                                                            p: 1,

                                                            borderRadius: '8px',
                                                            mb: 2,
                                                            flexWrap: 'wrap'
                                                        }}
                                                    >



                                                        <RadioGroup

                                                            value={multichoice}



                                                            onChange={(e) => {

                                                                const val = e.target.value
                                                                setmultichoice(val);


                                                            }}




                                                            sx={{ flex: 1, minWidth: '250px' }}
                                                        >
                                                            <FormControlLabel
                                                                value={ind}

                                                                sx={{ bgcolor: multichoice == ind && w.includes(multichoice) ? 'green' : (!(w.includes(ind)) && (multichoice == ind)) ? 'red' : ((w.includes(ind)) && (multichoice != ind)) ? 'green' : '' }}
                                                                disabled
                                                                control={<Radio />}
                                                                label={
                                                                    <Typography sx={{ wordBreak: 'break-word' }}>
                                                                        {val}
                                                                    </Typography>
                                                                }
                                                            />
                                                            {/* Add more options as needed */}
                                                        </RadioGroup>




                                                        {picans[ind] && (
                                                            <Box sx={{ ml: 2 }}>
                                                                <img
                                                                    onClick={() => viewimage(`http://localhost:5000/${picans[ind]}`)}
                                                                    style={{
                                                                        width: "150px",
                                                                        height: "100px",
                                                                        borderRadius: '.8rem',
                                                                        cursor: 'pointer',
                                                                        objectFit: 'cover'
                                                                    }}
                                                                    src={`http://localhost:5000/${picans[ind]}`}
                                                                    alt={`Option ${ind}`}
                                                                />
                                                            </Box>
                                                        )}
                                                    </Box >
                                                    <Divider />

                                                </>




                                            ))
                                        ) : catlistselected == 2 ? (



                                            <>
                                                <Box
                                                    sx={{
                                                        display: 'flex',
                                                        alignItems: 'center',
                                                        justifyContent: 'space-between',
                                                        p: 1,

                                                        borderRadius: '8px',
                                                        mb: 2,
                                                        flexWrap: 'wrap'
                                                    }}
                                                >



                                                    <Stack spacing={2} sx={{ alignItems: 'flex-end' }}>
                                                        <Select

                                                            sx={{ minWidth: 200, color: darkMode ? 'white' : 'black' }}
                                                            displayEmpty
                                                            required
                                                            value={multichoice}
                                                            onChange={(e) => {
                                                                const val = e.target.value
                                                                setmultichoice(val)

                                                            }}

                                                        >
                                                            <MenuItem disabled value="">
                                                                <em>Select an option</em>
                                                            </MenuItem>
                                                            {
                                                                answers.map((event, index) => {
                                                                    return (
                                                                        <MenuItem key={index} value={index} sx={{ display: 'flex', flexDirection: 'row', gap: 1 }}>{event}
                                                                            {


                                                                                picans[index] && (
                                                                                    <Box sx={{ ml: 2 }}>
                                                                                        <img
                                                                                            onClick={() => viewimage(`http://localhost:5000/${picans[index]}`)}
                                                                                            style={{
                                                                                                width: "150px",
                                                                                                height: "100px",
                                                                                                borderRadius: '.8rem',
                                                                                                cursor: 'pointer',
                                                                                                objectFit: 'cover'
                                                                                            }}
                                                                                            src={`http://localhost:5000/${picans[index]}`}
                                                                                            alt={`Option ${index}`}
                                                                                        />
                                                                                    </Box>
                                                                                )
                                                                            }
                                                                        </MenuItem>


                                                                    );
                                                                })
                                                            }


                                                            {

                                                            }

                                                        </Select>
                                                    </Stack>



                                                </Box>
                                                <Divider />

                                            </>










                                        ) : (<>
                                        </>)

                                }




                            </Box>

                            <Box sx={{ mt: 2, display: catlistselected != 3 ? 'none' : 'flex', flexDirection: 'column' }}>
                                <Typography>Type the Answer</Typography>
                                <TextField
                                    label="Enter Answer for direct answer module"
                                    variant="outlined"
                                    fullWidth
                                    disabled

                                    value={dirans}

                                    onChange={(e) => {

                                        const val = e.target.value
                                        setdirans(val);


                                    }}

                                    multiline
                                    rows={2}
                                    sx={{ marginBottom: '20px', mt: 2, bt: 2 }}
                                />

                                <Box sx={{ display: (dirimg == "" || dirimg == null) ? 'none' : 'block', width: "100%", alignContent: 'center', justifyContent: 'center', alignItems: 'center', justifyItems: 'center' }}>
                                    <img onClick={() => viewimage(`http://localhost:5000/${dirimg}`)} style={{ borderRadius: '.7rem', marginTop: "10px", width: "150px", height: "100px" }} src={`http://localhost:5000/${dirimg}`} alt="mainimg" />

                                </Box>
                            </Box>
                             {
                                            !(stupic == null || stupic == "") ?
                                                (
                                                    <>
                                                        <iframe
                                                            src={`http://localhost:5000/${(stupic)}`}
                                                            width="100%"
                                                            height="600"
                                                            style={{ border: 'none' }}
                                                            allow="fullscreen"
                                                            loading="lazy"
                                                        />
                                                    </>

                                                ) : (
                                                    <>
                                                    </>
                                                )
                                        }


                            <Box sx={{ display: 'flex', mt: 3, alignContent: 'center', justifyContent: 'center', textTransform: 'none', gap: 5 }}>
                                <Button
                                    startIcon={<FaArrowLeft />}
                                    disabled={queno == 1 || quizdata?.navigation == 0}
                                    onClick={() => setqueno((prev) => prev - 1)}
                                    variant="contained" // gives a filled background
                                    color="primary"     // default color, you can change it to "secondary", "success", etc.
                                    sx={{
                                        p: 1,
                                        borderRadius: '.2rem',
                                        backgroundColor: queno == tot ? 'primary.main' : 'grey.400',
                                        color: 'white',
                                        '&:hover': {
                                            backgroundColor: queno == tot ? 'primary.dark' : 'grey.500',
                                        },
                                    }}
                                >
                                    Previous
                                </Button>


                                <Button startIcon={<FaArrowRight />}
                                    disabled={(queno == tot || (catlistselected == 3 && (dirans == null || dirans == "")) || (((catlistselected == 0 || catlistselected == 2) && (multichoice === ""))) || (((catlistselected == 1) && (answersbyuser.length == 0))))}
                                    onClick={() => setqueno((prev) => prev + 1)}
                                    variant="contained" // gives a filled background
                                    color="primary"     // default color, you can change it to "secondary", "success", etc.
                                    sx={{
                                        p: 1,
                                        borderRadius: '.2rem',
                                        backgroundColor: queno == tot ? 'primary.main' : 'grey.400',
                                        color: 'white',
                                        '&:hover': {
                                            backgroundColor: queno == tot ? 'primary.dark' : 'grey.500',
                                        },
                                    }}
                                >
                                    Next
                                </Button>







                            </Box>
                            <Box>

                                <Box display="flex" alignItems="center" gap={1}>
                                    <EmojiEventsIcon color="warning" />
                                    <Typography fontWeight="bold"> {apoints}/{qpoints} Points obtained</Typography>
                                </Box>
                                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>

                                    <TextField placeholder="Enter Points by you" value={repoints} onChange={(e) => setrepoints(e.target.value)} disabled={!(catlistselected == 3 || catlistselected == 4)} type="number"  ></TextField>
                                    <TextField placeholder="Enter comment (By regrading AI comment will lose)" value={repointscom} onChange={(e) => setrepointscom(e.target.value)} disabled={!(catlistselected == 3 || catlistselected == 4)} type="text"  ></TextField>
                                    <Tooltip title="Only AI graded questions can edit the points" arrow>
                                        <Box sx={{ width: 'max-content' }}>


                                            <Button onClick={() => regrade()} disabled={!(catlistselected == 3 || catlistselected == 4)} sx={{ mt: 1 }} variant="contained" startIcon={<EmojiEventsIcon color="warning" />}>Regrade </Button>
                                        </Box>
                                       
                                    </Tooltip>

                                </Box>


                            </Box>





                        </Box>

                        <Box
                            sx={{
                                border: '1px solid',
                                borderColor: apoints != 0 ? 'success.main' : 'error.main',

                                color: apoints != 0 ? 'success.dark' : 'error.dark',
                                borderRadius: 2,
                                p: 2,
                                mt: 2,
                                mb: 2
                            }}
                        >
                            <Typography fontWeight="bold">
                                Correct Answer:
                            </Typography>
                            <Typography sx={{ mb: 1 }}>{correctAnswer}</Typography>

                            {comment && (
                                <Typography variant="body2" sx={{ fontStyle: 'italic' }}>
                                    (This question graded by AI :-)  {comment}
                                </Typography>
                            )}
                        </Box>


                    </Box>

                ) : (
                    <>
                    </>
                )
            }




            <Snackbar open={Openalert} autoHideDuration={6000} onClose={() => setOpenalert(false)}>
                <Alert onClose={() => setOpenalert(true)} severity={AlertSeverity} sx={{ width: '100%' }}>
                    {AlertMessage}
                </Alert>

            </Snackbar>
            <>
                <Dialog open={openimageview} onClose={() => setopenimageview(false)} >
                    <DialogActions>

                        <Tooltip title="Close Imag view" arrow>
                            <IconButton onClick={() => setopenimageview(false)} sx={{ mt: 0, float: 'right' }}>
                                <CloseIcon />
                            </IconButton>
                        </Tooltip>
                    </DialogActions>
                    <DialogTitle>Image viewer</DialogTitle>

                    <DialogContent>

                        <img src={imageviewwhat} alt=":-(" />
                    </DialogContent>

                </Dialog>



                <Dialog open={open} onClose={() => setOpen(false)}>
                    <DialogTitle>Do you want to submit this quiz?</DialogTitle>
                    <DialogActions>
                        <Button onClick={() => setOpen(false)}>Cancel</Button>
                        <Button autoFocus>
                            Submit
                        </Button>
                    </DialogActions>
                </Dialog>
            </>
        </Box >
    )


}
