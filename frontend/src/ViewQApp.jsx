


import React, { useEffect, useRef, useCallback } from "react";
import axios from "axios";
import Lightbox from "yet-another-react-lightbox";
import { SeesionContextsele, useSeesionContext } from "./SeesionContext";
import { useQue } from "./QuestionSelectionContext";
import "yet-another-react-lightbox/styles.css";
import PerfectScrollbar from 'react-perfect-scrollbar'


import ReactMarkdown from 'react-markdown'
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter'
import { oneDark } from 'react-syntax-highlighter/dist/esm/styles/prism';

import { FaArrowLeft, FaArrowRight } from 'react-icons/fa';
import { Box, Button, AppBar, IconButton, Container, FormControlLabel, RadioGroup, Snackbar, Alert, TextField, Menu, ListItem, CircularProgress, Tooltip, Avatar, styled, MenuItem, Typography, Drawer, Checkbox, Radio, LinearProgress, Dialog, DialogTitle, DialogContent, DialogActions, Divider } from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import { faFileUpload } from "@fortawesome/free-solid-svg-icons";
import { useQtot } from "./Qtot";
import { BrowserRouter as Router, Route, Routes, Link, useParams, useNavigate } from 'react-router-dom';
import { useUerst } from "./UserstContext";
import Select from "@mui/material/Select";
import { useSeesionContextShuffke } from "./SeesionContextshuffle";
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import { useDqquestions } from "./DQContext ";
import Stack from "@mui/joy/Stack";
import { useCqquestions } from "./CQContext";
import { useState } from "react";
import SvgIcon from '@mui/material/SvgIcon';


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


export default function ViewQApp() {

    const user = useState(null)
    const { tot } = useQtot()
    const { queno, setqueno } = useQue()
    const { shufarr, setshufarr } = useSeesionContextShuffke()

    const { ulpast, setulpast } = useLin()
    const [openslidebar, setopenslidebar] = useState(true);
    const drawerWidth = 280
    const { drq, setdrq } = useDqquestions()
    const { Titles } = useTitltes()
    const [mix, setmix] = useState(0)
    const [UploadPercentage, setUploadPercentage] = useState(0)
    const { userst } = useUerst()
    const saveTimeout = useRef(null);
    const navigate = useNavigate()
    const [creditionals, setcreditionals] = useState(false)
    const [selectedCountry, setselectedCountry] = useState("United States")
    const [answers, setanswers] = useState([])
    const [accesslink, setaccesslink] = useState('')
    const { username, setusername } = useUername()

    const [openimageview, setopenimageview] = useState(false)
    const [imageviewwhat, setimageviewwhat] = useState('')
    const [answersbyuser, setanswersbyuser] = useState([])

    const [anchorEl, setAnchorEl] = useState(null);
    const [text, setText] = useState('');

    const [accesslinkgive, setacceeslinkgive] = useState('')
    const [stans, setstans] = useState('')
    const [mainans, setmainans] = useState('')
    const [mainImg, setmainImg] = useState('')
    const [mainimg, setmainimg] = useState('')
    const { QId } = useParams()
    const [selectedtypes2, setselectedtypes2] = useState(0)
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
    const [open, setOpen] = useState(false)
    const [blibker, setblibker] = useState(false);
    const [selectedtypes, setselectedtypes] = useState(0)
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

    const VHI = styled('input')({
        clip: ' react(0,0,0,0)',
        clipPath: 'inset(50%)',
        height: 1,
        overflow: 'hidden',
        position: 'absolute',
        bottom: 0,
        left: 0,
        whiteSpace: 'nowrap',
        width: 1



    })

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



    const saveanswers = useCallback((shufarr, catlistselected, QId, multichoice, answersbyuser, dirans, queno, takesdata, sessionsta, mix) => {
        if (saveTimeout.current) {
            clearTimeout(saveTimeout.current)
        }







        saveTimeout.current = setTimeout(() => {

            showAlert(sessionsta, "success")

            let answerr;

            if (catlistselected == 0 || catlistselected == 2) {
                answerr = multichoice

            } else if (catlistselected == 1) {
                answerr = answersbyuser

            } else if (catlistselected == 3) {
                answerr = dirans

            }


            fetch('http://localhost:5000/saveAnswers', {  // Node.js server endpoint
                method: 'POST',
                credentials: 'include',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({


                    link: QId,
                    ans: answerr,
                    qno: mix == 1 ? shufarr.indexOf(queno) + 1 : queno,
                    type: catlistselected,

                    take: takesdata.length == 0 ? 1 : sessionsta == "end" ? takesdata[0].term + 1 : takesdata[0].term


                })



            })
                .then(async (respone) => {


                    const data = await respone.json()




                    if (respone.status == 200) {
                        showAlert("saved", "success")

                    } else {
                        showAlert("Error saving", "warning")
                    }





                })


                .catch(err => {

                    showAlert("Request : " + err.message, "error");


                })

        }, 500);
    }, [])






    function handleSubmit() {





        const now = new Date()


        const timesta = new Date(now.getTime())



        const time24 = timesta.toLocaleTimeString('en-GB',
            {

                hour12: false,        // disables AM/PM
                hour: '2-digit',
                minute: '2-digit',
                second: '2-digit'
            });




        fetch('http://localhost:5000/SubmitQuiz', {  // Node.js server endpoint

            method: 'POST',
            credentials: 'include',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({


                link: QId,
                term: takesdata.length == 0 ? 1 : takesdata[0]?.term,
                st: time24,
                dt: timesta.toLocaleDateString('en-GB', {
                    month: "2-digit",
                    year: 'numeric',
                    day: '2-digit',
                })

            })





        })
            .then(async (respone) => {


                if (respone.status == 200) {
                    setqueno(0)
                    navigate('/')
                }









            })


            .catch(err => {

                showAlert("Request : " + err.message, "error");


            })


    }


    useEffect(() => {



        const timer = document.getElementById('timer')

        let functiontimer
        let cv = ""

        if (QId != "") {



            setdg(true)


            fetch('http://localhost:5000/IsValid', {  // Node.js server endpoint
                method: 'POST',
                credentials: 'include',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({


                    link: QId,

                })



            })
                .then(async (respone) => {


                    const data = await respone.json()




                    if (respone.status == 403) {
                        showAlert("Access Denied", "warning")
                        navigate("/")
                    }

                    if (respone.status == 404 || respone.status == 401) {
                        showAlert(data.message, "warning")
                        navigate("/")
                    }




                })


                .catch(err => {

                    showAlert("Request : " + err.message, "error");


                })



            fetch('http://localhost:5000/GetAllquizdata', {  // Node.js server endpoint
                method: 'POST',
                credentials: 'include',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({


                    link: QId,


                })



            })
                .then(async (response) => {



                    if (response.status == 200) {


                        const data = await response.json()
                        setquizdata(data[0])
                        setmix(data[0].mix)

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

            fetch('http://localhost:5000/gettakeinformation', {  // Node.js server endpoint
                method: 'POST',
                credentials: 'include',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({


                    link: QId,

                })



            })
                .then(async (responem) => {


                    const datam = await responem.json()




                    if (responem.status == 200) {

                        if (datam.length != 0) {
                            settakesdata(datam)







                            if (comparedates(datam[0].dt) == "now") {
                                if (comparetimes(datam[0].et) == "old") {
                                    setsessionsta('end')
                                    cv = "end"
                                } else {
                                    setsessionsta('continue')
                                    cv = "continue"
                                }

                            } else if (comparedates(datam[0].dt) == "old") {
                                setsessionsta('end')
                                cv = "end"

                            } else {
                                setsessionsta('continue')
                                cv = "continue"
                            }











                        } else {
                            setsessionsta('end')
                            cv = "end"


                        }


                        if (cv == "continue") {


                            if (timer) {



                                if (!(datam[0].dt == "" || datam[0].dt == null)) {
                                    functiontimer = setInterval(() => {

                                        timer.textContent = (formatDuration(caluclatetime(datam[0].et)))
                                        if (caluclatetime(datam[0].et) < 1) {
                                            clearTimeout(functiontimer)
                                            alert("times UP Submitting....")
                                            navigate('/')
                                        }
                                    }, 1000);

                                }




                            }

                        }










                    } else {
                        showAlert("Invalid", "error")
                    }


                })


                .catch(err => {

                    showAlert("Request : " + err.message, "error");


                })
















        }



        return (() => {
            clearTimeout(functiontimer)
            clearInterval(functiontimer)

        })









    }, [QId, cmq])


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

    async function addQimage(e) {
        const file = e.target.files[0];
        const filetype = file?.type;



        const formData = new FormData();
        formData.append("file", file);

        formData.append("det", QId);  // Ensure QId is defined
        formData.append("Qno", queno);  // Ensure Qno is defined

        formData.append("take", takesdata.length == 0 ? 1 : sessionsta == "end" ? takesdata[0].term + 1 : takesdata[0].term);  // Ensure Qno is defined


        try {
            const res = await axios.post("http://localhost:5000/uploadstu", formData, {
                headers: {
                    "Content-Type": "multipart/form-data"
                },
                withCredentials: true,

                onUploadProgress: (progressEvent) => {
                    const percent = Math.round((progressEvent.loaded * 100) / progressEvent.total);
                    setUploadPercentage(percent);
                }
            });
            if (res.data.message == "Image uploaded and moved successfully") {
                setstans(res.data.path)
                showAlert(res.data.message, "success");
            }



        } catch (err) {
            showAlert(`Upload failed: ${err}`, "error");
            console.error(err);
        }
    }

    function delimg(para, del) {



        fetch('http://localhost:5000/delmainimg', {  // Node.js server endpoint
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({


                file: para,

                det: QId,
                qno: queno,
                del: del,
                take: takesdata.length == 0 ? 1 : takesdata.length + 1
            })



        })
            .then(response => response.json())

            .then(data => {

                showAlert(data.message, "warning");
                if (del = "mainimg") {
                    setstans('')
                }

                if (del = "dir_pic") {
                    setstans('')
                }


            })
            .catch(err => {

                showAlert("Request failed: " + err.message, "error");
            })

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




    const addtake = () => {

        let functiontimer;



        setdg(false)




        if (sessionsta == "end") {




            if (accesslink != accesslinkgive) {
                showAlert('Invalid Access Link', "warning")
                return
            }
            if (quizdata.minutes != 0) {
                const now = new Date()

                const timesta = new Date(now.getTime() + quizdata.minutes * 60000)



                const time24 = timesta.toLocaleTimeString('en-GB',
                    {

                        hour12: false,        // disables AM/PM
                        hour: '2-digit',
                        minute: '2-digit',
                        second: '2-digit'
                    });


                fetch('http://localhost:5000/AddTake', {  // Node.js server endpoint
                    method: 'POST',
                    credentials: 'include',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({


                        link: QId,
                        et: time24,
                        dt: timesta.toLocaleDateString('en-GB', {
                            month: "2-digit",
                            year: 'numeric',
                            day: '2-digit',
                        }),
                        term: takesdata.length == 0 ? 1 : sessionsta == "end" ? takesdata[0].term + 1 : takesdata[0].term




                    })



                })
                    .then(async (response) => {


                        const data = await response.json()

                        if (response.status == 200) {





                            showAlert(data.message, "success")

                            setcreditionals(true)
                            const timer = document.getElementById('timer')
                            if (timer) {


                                functiontimer = setInterval(() => {

                                    timer.textContent = (formatDuration(caluclatetime(time24)))
                                    if (caluclatetime(time24) < 1) {
                                        clearTimeout(functiontimer)
                                        alert("times UP Submitting....")
                                        navigate('/')
                                    }
                                }, 1000);



                            }





                        } else {
                            showAlert(data.message, "error")
                        }

                    })


                    .catch(err => {

                        showAlert("Request failedsss2: " + err.message, "error");


                    })




            } else {


                fetch('http://localhost:5000/AddTake2', {  // Node.js server endpoint
                    method: 'POST',
                    credentials: 'include',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({


                        link: QId,

                        term: takesdata.length == 0 ? 1 : sessionsta == "end" ? takesdata[0].term + 1 : takesdata[0].term


                    })



                })
                    .then(async (response) => {


                        const data = await response.json()

                        if (response.status == 200) {
                            showAlert(data.message, "success")

                            setcreditionals(true)





                        } else {
                            showAlert(data.message, "error")
                        }

                    })


                    .catch(err => {

                        showAlert("Request failedsss2: " + err.message, "error");


                    })



            }

        } else {
            if (accesslink != accesslinkgive) {
                showAlert('Invalid Access Link', "warning")
                return
            }

            setcreditionals(true)

        }


        fetch('http://localhost:5000/gettakeinformation', {  // Node.js server endpoint
            method: 'POST',
            credentials: 'include',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({


                link: QId,

            })



        })
            .then(async (responem) => {
                const datam = await responem.json()

                if (mix == 1) {
                    if (JSON.parse(datam[0].shuffle).length == 0) {
                        let rf = Array.from({ length: cmq.length }, (_, i) => i + 1); // [1, 2, ..., 20]

                        // Fisher-Yates shuffle
                        for (let i = rf.length - 1; i > 0; i--) {
                            const j = Math.floor(Math.random() * (i + 1));
                            [rf[i], rf[j]] = [rf[j], rf[i]];
                        }
                        fetch('http://localhost:5000/updateshuffle', {  // Node.js server endpoint
                            method: 'POST',
                            credentials: 'include',
                            headers: {
                                'Content-Type': 'application/json',
                            },
                            body: JSON.stringify({


                                link: QId,
                                arr: JSON.stringify(rf)


                            })



                        })
                            .then(async (response222) => {



                                setshufarr(rf)


                            })


                            .catch(err => {

                                showAlert("Request failedsss2: " + err.message, "error");


                            })



                    } else {
                        setshufarr(JSON.parse(datam[0].shuffle))
                    }
                }




            })
            .catch((err) => {
                alert(err)
            })



        return (clearInterval(functiontimer))

    }

    useEffect(() => {
        if (QId && takesdata) {





            fetch('http://localhost:5000/Getnextqno', {  // Node.js server endpoint
                method: 'POST',
                credentials: 'include',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({

                    link: QId,
                    take: takesdata.length > 0 ? sessionsta == "end" ? takesdata[0].term + 1 : takesdata[0].term : 1

                })



            })
                .then(async (response) => {


                    const data = await response.json()


                    if (response.status == 200) {


                        if (data.length != 0) {
                            setqueno(data[0].qno == 1 ? data[0].qno : data[0].qno + 1)
                        } else {
                            fetch('http://localhost:5000/GetAllQuestionsC', {  // Node.js server endpoint
                                method: 'POST',
                                credentials: 'include',
                                headers: {
                                    'Content-Type': 'application/json',
                                },
                                body: JSON.stringify({

                                    link: QId,

                                })



                            })
                                .then(async (response) => {


                                    const data = await response.json()

                                    if (response.statusText == 200) {
                                        setqueno(data[0].qno)

                                    } else {
                                        setqueno(1)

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
        }

    }, [QId, takesdata])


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


            saveanswers(
                shufarr,
                catlistselected,
                QId,
                multichoice,
                JSON.stringify(updated),
                dirans,
                queno,
                takesdata,
                sessionsta,
                mix

            );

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

                link: QId,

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


        if (queno && QId && username && shufarr) {


            setanswersbyuser([])
            setdirans("")



            setmultichoice(-1)

            setmainloading(true)

            fetch('http://localhost:5000/GetAll', {  // Node.js server endpoint
                method: 'POST',
                credentials: 'include',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({


                    link: QId,
                    qno: mix == 1 ? shufarr.indexOf(queno) + 1 : queno,

                })



            })
                .then(response => response.json())

                .then(data => {

                    if (data) {




                        setmainans(data[0].question)

                        setcatlistselected(data[0].type)
                        if (data[0].type != 3) {
                            setanswers(JSON.parse(data[0].answers))


                        } else {
                            setanswers([])
                        }




                        setpicans(JSON.parse(data[0].pic_ans))


                    }

                    setmainloading(false)



                    fetch('http://localhost:5000/Getans', {  // Node.js server endpoint
                        method: 'POST',
                        credentials: 'include',
                        headers: {
                            'Content-Type': 'application/json',
                        },
                        body: JSON.stringify({


                            link: QId,
                            qno: Number(mix == 1 ? shufarr.indexOf(queno) + 1 : queno),
                            term: takesdata.length == 0 ? 1 : sessionsta == "end" ? takesdata[0].term + 1 : takesdata[0].term

                        })



                    })
                        .then(async (responsef) => {

                            if (responsef.status == 200) {
                                const ddd = await responsef.json()


                                if (ddd.length > 0) {


                                    if (data[0].type == 0 || data[0].type == 2) {
                                        setmultichoice(ddd[0].ans)
                                    } else if (data[0].type == 3) {
                                        setdirans(ddd[0].ans)

                                    } else if (data[0].type == 1) {
                                        setanswersbyuser(JSON.parse(ddd[0].ans))
                                    } else if (data[0].type == 4) {

                                        setstans(ddd[0].stupic)
                                    }




                                } else {
                                    setstans('')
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











        }


    }, [queno, QId, username, shufarr])





    const closebtn = (e) => {

        setanswers((prev) => {
            return prev.filter((_, ind) => ind !== e)
        })

        setpicans((prev) => {
            let fg = prev.filter((_, ind) => ind !== e)
            fetch('http://localhost:5000/savepicans', {  // Node.js server endpoint
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    qno: mix == 1 ? shufarr.indexOf(queno) + 1 : queno, // Send the user's name or username
                    link: QId,
                    user_name: username,
                    ind: e,
                    type: 'del',
                    picans: (JSON.stringify(fg)),

                })






            })
                .then(response2 => response2.json())
                .then(responseData2 => {
                    if (responseData2.message == "success") {
                        showAlert("Done", "success");
                    } else if (responseData2.error) {
                        showAlert("Something went wrong", "error");
                    }
                })
                .catch(error => {
                    console.error("Error sending summary to backend:", error);
                });

            return fg
        })


    }






    return (

        <Box sx={{ mt: 1, p: 1, overflowY: "scroll" }}>

            <LinearProgress style={{ display: mainloading ? "block" : 'none' }} />

            {
                creditionals ? (
                    <PerfectScrollbar style={{ maxHeight: '730px' }}>

                        <Box sx={{ mt: .3, p: 1, gap: 1 }}>
                            <Typography>Question :{queno}</Typography>

                            <Typography variant="standard" fullWidth multiline style={{ fontWeight: 'bolder', fontSize: 'large' }}  > <MarkdownCodeRenderer content={mainans}  /></Typography>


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
                                                            sx={{ flex: 1, minWidth: '250px' }}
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
                                                                saveanswers(
                                                                    shufarr,
                                                                    catlistselected,
                                                                    QId,
                                                                    val,
                                                                    answersbyuser,
                                                                    dirans,
                                                                    queno,
                                                                    takesdata,
                                                                    sessionsta,
                                                                    mix
                                                                );

                                                            }}




                                                            sx={{ flex: 1, minWidth: '250px' }}
                                                        >
                                                            <FormControlLabel
                                                                value={ind}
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
                                                            required
                                                            value={multichoice === '' ? '' : Number(multichoice)}  // Safely handle string/int
                                                            displayEmpty
                                                            onChange={(e) => {
                                                                const val = e.target.value;
                                                                setmultichoice(val);  // val is a number
                                                                saveanswers(
                                                                    shufarr,
                                                                    catlistselected,
                                                                    QId,
                                                                    val,
                                                                    answersbyuser,
                                                                    dirans,
                                                                    queno,
                                                                    takesdata,
                                                                    sessionsta,
                                                                    mix
                                                                );
                                                            }}

                                                        >
                                                            <MenuItem disabled value="">
                                                                <em>Select an option</em>
                                                            </MenuItem>{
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




                                                        </Select>
                                                    </Stack>



                                                </Box>
                                                <Divider />

                                            </>










                                        ) : (
                                            <>
                                                <Button style={{ textTransform: 'none', marginTop: '1px', backgroundColor: !(stans == "" || stans == null) ? 'red' : '' }} component="label" role={undefined} variant="contained" tabIndex={-1} startIcon={(stans == "" || stans == null) ? <CloudUploadIcon /> : <CloseIcon />} >


                                                    {(stans == "" || stans == null) ? 'Upload file' : 'Delete file'}
                                                    {
                                                        (stans == "" || stans == null) ?
                                                            <VHI type="file" onChange={(stans == "" || stans == null) ? (e) => addQimage(e) : ''} />
                                                            : (
                                                                <VHI type="button" onClick={() => delimg(stans, "mainimg")} />
                                                            )

                                                    }




                                                </Button>


                                                <a href={`http://localhost:5000/${stans}`} target="_blank" rel="noopener noreferrer">
                                                    File can be viewed here
                                                </a>
                                                {
                                                    !(stans == null || stans == "") ?
                                                        (
                                                            <>
                                                                <iframe
                                                                    src={`http://localhost:5000/${(stans)}`}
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


                                            </>

                                        )

                                }




                            </Box>

                            <Box sx={{ mt: 2, display: catlistselected != 3 ? 'none' : 'flex', flexDirection: 'column' }}>
                                <Typography>Type the Answer</Typography>
                                <TextField
                                    label="Enter Answer for direct answer module"
                                    variant="outlined"
                                    fullWidth
                                    value={dirans}
                                    onChange={(e) => {
                                        const val = e.target.value;
                                        setdirans(val);
                                        saveanswers(
                                            shufarr,
                                            catlistselected,
                                            QId,
                                            multichoice,
                                            answersbyuser,
                                            val,
                                            queno,
                                            takesdata,
                                            sessionsta,
                                            mix
                                        );
                                    }}
                                    multiline
                                    minRows={2}      // starts at 2 rows
                                    maxRows={10}     // grows up to 10 rows before scrolling
                                    sx={{ marginBottom: '20px', mt: 2 }}
                                />

                                <Box sx={{ display: (dirimg == "" || dirimg == null) ? 'none' : 'block', width: "100%", alignContent: 'center', justifyContent: 'center', alignItems: 'center', justifyItems: 'center' }}>
                                    <img onClick={() => viewimage(`http://localhost:5000/${dirimg}`)} style={{ borderRadius: '.7rem', marginTop: "10px", width: "150px", height: "100px" }} src={`http://localhost:5000/${dirimg}`} alt="mainimg" />

                                </Box>
                            </Box>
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
                                    Previous {quizdata?.navigation}
                                </Button>
                                {
                                    <Button

                                        onClick={() => setOpen(true)}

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
                                        Submit
                                    </Button>

                                }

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


                        </Box>

                    </PerfectScrollbar>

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

                <Dialog PaperProps={{
                    sx: {
                        width: '900px',
                        maxWidth: '90%', // optional: makes it responsive
                    },
                }} open={dg}>

                    <DialogActions>
                        <IconButton onClick={() => setdg(false)}>
                            <CloseIcon />
                        </IconButton>
                    </DialogActions>
                    <DialogTitle>About your quiz take</DialogTitle>
                    <Divider sx={{ color: darkMode ? 'white' : 'black' }} />

                    <DialogContent>

                        <Box sx={{ display: 'flex', gap: 3, flexDirection: 'column' }}>

                            <Typography>Take No : {takesdata.length > 0 ? sessionsta == "end" ? takesdata[0].term + 1 : takesdata[0].term : 1}   {quizdata.attemptstatus == 1 ? "/" + quizdata.attempts : '/ Unlimited'}</Typography>
                            <Typography>Quiz name : {quizdata.quizname}</Typography>

                            <Typography>Type : {quizdata.navigation == 0 ? "This quiz is navigated quiz means that one you need to complete question 1 to go to question 2" : "Free quiz"}</Typography>
                            <Typography>   Time  : {quizdata.minutes != 0 ? `This quiz limited to ${quizdata.minutes} to complete.` : "This quiz has no time"} </Typography>
                            {
                                quizdata.accesstype == 1 ?
                                    (

                                        <>

                                            <Typography>  This quiz has protected with the access link means acces link need to be accessed to take quiz </Typography>
                                            <TextField type="password" placeholder="Enter Access link" onChange={(e => setacceeslinkgive(e.target.value))} />


                                        </>
                                    ) : (
                                        <>
                                        </>
                                    )
                            }

                        </Box>
                        <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', mt: 2 }}>
                            <Button onClick={() => addtake()} disabled={quizdata.ispublished == 0 || ((quizdata.attemptstatus === 1) ? quizdata.attempts < Number(takesdata.length > 0 ? sessionsta == "end" ? takesdata[0].term + 1 : takesdata[0].term : 1) : false || quizdata.accesstype == 1 && ((accesslinkgive == null || accesslinkgive == "")))} variant="contained"> {quizdata.ispublished == 1 ? quizdata.attempts < Number(takesdata.length > 0 ? sessionsta == "end" ? takesdata[0].term + 1 : takesdata[0].term : 1) && quizdata.attemptstatus == 1 ? "All attempts Gone" : sessionsta == "end" ? "Start Quiz" : "Continue" : 'Not published'}  </Button>
                        </Box>

                    </DialogContent>
                </Dialog>


                <Dialog open={open} onClose={() => setOpen(false)}>
                    <DialogTitle>Do you want to submit this quiz?</DialogTitle>
                    <DialogActions>
                        <Button onClick={() => setOpen(false)}>Cancel</Button>
                        <Button onClick={handleSubmit} autoFocus>
                            Submit
                        </Button>
                    </DialogActions>
                </Dialog>
            </>
        </Box >
    )



}