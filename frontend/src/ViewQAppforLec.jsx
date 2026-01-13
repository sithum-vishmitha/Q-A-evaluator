


import React, { useEffect, useRef } from "react";
import axios from "axios";
import Lightbox from "yet-another-react-lightbox";
import { useQue } from "./QuestionSelectionContext";
import "yet-another-react-lightbox/styles.css";
import PerfectScrollbar from 'react-perfect-scrollbar'
import { Box, Button, AppBar, IconButton, Container, FormControlLabel, RadioGroup, Snackbar, Alert, TextField, Menu, ListItem, CircularProgress, Tooltip, Avatar, styled, MenuItem, Typography, Drawer, Checkbox, Radio, LinearProgress, Dialog, DialogTitle, DialogContent, DialogActions, Divider } from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import { faFileUpload } from "@fortawesome/free-solid-svg-icons";
import { useQtot } from "./Qtot";
import { BrowserRouter as Router, Route, Routes, Link, useParams, useNavigate } from 'react-router-dom';
import { useUerst } from "./UserstContext";
import Select from "@mui/material/Select";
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
const styledLink = styled(Link)({
    textDecoration: 'none',
    color: 'inherit',

});


export default function ViewQAppforLec() {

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

    const navigate = useNavigate()
    const [selectedCountry, setselectedCountry] = useState("United States")
    const [answers, setanswers] = useState([])
    const [accesslink, setaccesslink] = useState('')
    const { username, setusername } = useUername()

    const [openimageview, setopenimageview] = useState(false)
    const [imageviewwhat, setimageviewwhat] = useState('')
    const [answersbyuser, setanswersbyuser] = useState([])

    const [anchorEl, setAnchorEl] = useState(null);
    const [text, setText] = useState('');

    const [mainans, setmainans] = useState('')
    const [mainImg, setmainImg] = useState('')
    const [mainimg, setmainimg] = useState('')
    const { QId } = useParams()
    const [selectedtypes2, setselectedtypes2] = useState(0)
    const [Openimgviewer, setOpenimgviewer] = useState(false)
    const [Qno, setQno] = useState(1)
    const [picans, setpicans] = useState([])
    const [dirimg, setdirimg] = useState("")
    const [summary, setsummary] = useState('');
    const { cmq, setcmq } = useCqquestions()
    const [dirans, setdirans] = useState('')
    const [title, setTitle] = useState('Summerizer');
    const [mainloading, setmainloading] = useState(false)
    const [blibker, setblibker] = useState(false);
    const [selectedtypes, setselectedtypes] = useState(0)
    const userprofileMenu = Boolean(anchorEl)
    const [accesstype, setaccesstype] = useState(0)
    const gb = useRef(null)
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


    useEffect(() => {


        fetch('http://localhost:5000/IsAccess', {  // Node.js server endpoint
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
    }, [QId])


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


                const data = await response.json()

                if (response.statusText == 200) {
                    setqueno(data[0].qno)
                }

            })


            .catch(err => {

                showAlert("Request failedsss2: " + err.message, "error");


            })
    }, [username])

    const showAlert = (message, severity) => {
        setAlertMessage(message)
        setAlertSeverity(severity)
        setOpenalert(true)
    }


    const addsubimage = async (e, ind) => {

        const file = e.target.files[0];
        const filetype = file?.type;


        if (!file || !filetype.startsWith("image/")) {
            showAlert("Invalid file type. Expected Image", "error");
            return;
        }

        const formData = new FormData();
        formData.append("ind", ind);
        formData.append("det", QId);  // Ensure QId is defined
        formData.append("Qno", queno);  // Ensure Qno is defined



        try {
            const res = await axios.post("http://localhost:5000/uploadsubimage", formData, {
                headers: {
                    "Content-Type": "multipart/form-data"
                },
                onUploadProgress: (progressEvent) => {
                    const percent = Math.round((progressEvent.loaded * 100) / progressEvent.total);
                    setUploadPercentage(percent);
                }
            });

            showAlert(res.data.message, "success");
            if (res.data.message == "Image uploaded and moved successfully") {





                setpicans((prev) => {

                    const updated = [...prev]
                    updated[ind] = res.data.path


                    fetch('http://localhost:5000/savepicans', {  // Node.js server endpoint
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json',
                        },
                        body: JSON.stringify({
                            qno: queno, // Send the user's name or username
                            link: QId,
                            user_name: username,
                            ind: ind,
                            del: 'norm',
                            picans: (JSON.stringify(updated)),

                        })






                    })
                        .then(response2 => response2.json())
                        .then(responseData2 => {
                            if (responseData2.message) {
                                showAlert("Summary saved:", "success");
                            } else if (responseData2.error) {
                                showAlert(responseData2.error, "success");
                            }
                        })
                        .catch(error => {
                            console.error("Error sending summary to backend:", error);
                        });

                    return updated


                })



            }


        } catch (err) {
            showAlert(`Upload failedzzzzzzzzzz: ${err}`, "error");
            console.error(err);

        }

    }

    const catlist = [
        {
            "item": "Multiple choice"
        },

        {
            "item": "Select choice (Check box)"
        },

        {
            "item": "Dropdown"
        },

        {
            "item": "Direct Answer"
        },

    ]


    const types = [
        {
            "item": "Direct type"
        },

        {
            "item": "Random"
        },



    ]

    const types2 = [
        {
            "item": "Sequetial only"
        },

        {
            "item": "Any question"
        },



    ]

    const catlistselectedfun = (e) => {

        setcatlistselected(e.target.value)
    }



    const typesselectedfun = (e) => {

        setselectedtypes(e)
    }

    async function dirimgup(e) {
        const file = e.target.files[0];
        const filetype = file?.type;

        if (!file || !filetype.startsWith("image/")) {
            showAlert("Invalid file type. Expected Image", "error");
            return;
        }

        const formData = new FormData();
        formData.append("file", file);

        formData.append("det", QId);  // Ensure QId is defined
        formData.append("Qno", queno);  // Ensure Qno is defined



        try {
            const res = await axios.post("http://localhost:5000/uploaddirimage", formData, {
                headers: {
                    "Content-Type": "multipart/form-data"
                },
                onUploadProgress: (progressEvent) => {
                    const percent = Math.round((progressEvent.loaded * 100) / progressEvent.total);
                    setUploadPercentage(percent);
                }
            });

            showAlert(res.data.message, "success");
            if (res.data.message == "Image uploaded and moved successfully") {
                setdirimg(res.data.path)


            }


        } catch (err) {
            showAlert(`Upload failedzzzzzzzzzz: ${err}`, "error");
            console.error(err);
        }

    }

    const typesselectedfun2 = (e) => {

        setselectedtypes2(e)
    }


    const handleCountryChange = (e) => {
        setselectedCountry(e.target.value);

    };

    const handleCloseuserprofileMenu = (event) => {


        setAnchorEl(null)
    }

    const changetheans = (e, e2) => {
        setanswers((prev) => {
            const updated = [...prev]
            updated[e2] = { ...updated[e2], item: e }
            return updated

        })

    }

    const viewimage = (para) => {

        setimageviewwhat(para)
        setopenimageview(true)
    }

    const changetheanss = (e, e2) => {



        setanswersbyuser((prev) => {
            const updated = [...prev]
            updated[e2] = e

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


                link: QId,
                qno: queno,

            })



        })
            .then(response => response.json())

            .then(data => {

                if (data) {

                    setmainans(data[0].question)
                    setmainImg(data[0].mainimg)

                    setcatlistselected(data[0].type)
                    if (data[0].type != 3) {
                        setanswers(JSON.parse(data[0].answers))


                    } else {
                        setanswers([])
                    }
                    setselectedtypes(data[0].mix)
                    setselectedtypes2(data[0].navigation)
                    setaccesstype(data[0].accessType)
                    setaccesslink(data[0].accesslink)



                    setpicans(JSON.parse(data[0].pic_ans))


                }

                setmainloading(false)


            })
            .catch(err => {

                showAlert("Request ssssssssssssss: " + err.message, "error");
                setmainans('')
                setmainImg('')
                setcatlistselected(0)
                setselectedtypes(0)
                setselectedtypes2(0)
                setaccesstype(0)
                setaccesslink('')
                setanswers([])
                setpicans([])

                setmainloading(false)
            })



    }, [queno, QId, username])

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
                del: del
            })



        })
            .then(response => response.json())

            .then(data => {

                showAlert(data.message, "warning");
                if (del = "mainimg") {
                    setmainImg('')
                }

                if (del = "dir_pic") {
                    setdirimg('')
                }


            })
            .catch(err => {

                showAlert("Request failedssssssssssss: " + err.message, "error");
            })

    }


    function delimg2(para, ind) {







        fetch('http://localhost:5000/delmainimg2', {  // Node.js server endpoint
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({


                file: para,


                det: QId,
                qno: queno,

                ind: ind,
                arr: picans
            })



        })
            .then(response => response.json())

            .then(data => {

                showAlert(data.message, "warning");
                if (data.message == "Image deleted") {

                    setpicans((prev) => {
                        const updated = [...prev]
                        updated[ind] = ""

                        return updated
                    })



                }





            })
            .catch(err => {

                showAlert("aaaaaaaaaaaaaaaaaaaaa: " + err.message, "error");
            })

    }

    async function addQimage(e) {
        const file = e.target.files[0];
        const filetype = file?.type;

        if (!file || !filetype.startsWith("image/")) {
            showAlert("Invalid file type. Expected Image", "error");
            return;
        }

        const formData = new FormData();
        formData.append("file", file);

        formData.append("det", QId);  // Ensure QId is defined
        formData.append("Qno", queno);  // Ensure Qno is defined



        try {
            const res = await axios.post("http://localhost:5000/upload", formData, {
                headers: {
                    "Content-Type": "multipart/form-data"
                },
                onUploadProgress: (progressEvent) => {
                    const percent = Math.round((progressEvent.loaded * 100) / progressEvent.total);
                    setUploadPercentage(percent);
                }
            });
            if (res.data.message == "Image uploaded and moved successfully") {
                setmainImg(res.data.path)
                showAlert(res.data.message, "success");
            }



        } catch (err) {
            showAlert(`Upload failed: ${err}`, "error");
            console.error(err);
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
    const handleOpenuserprofileMenu = (event) => {
        setAnchorEl(event.currentTarget);
    }




    const addmorequiz = () => {
        setanswers((prev) =>

            [...prev, { item: `Answer${answers.length}`, val: 0 }]

        )

        setpicans((prev) =>

            [...prev, '']

        )
    }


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
                    qno: queno, // Send the user's name or username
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



    function SaveQuestion() {

        if (mainans == "" || mainans == null) {
            showAlert("Question required", 'error')
            return
        }

        if (catlistselected == 3 && (dirans == null || dirans == "")) {
            showAlert("Direct answer mosule need direct answer", 'error')
            return
        }


        const hasone = answers.some((item) => item.val === 1)
        if (catlistselected != 3 && (answers.length == 0 || !hasone)) {
            showAlert("Answers need full requiremnts. At least one correct answer should in the answers", 'error')
            return
        }



        if (accesstype == 1 && accesslink == "") {
            showAlert("Access link required or remove type", 'error')
            return
        }



        fetch('http://localhost:5000/SaveQuestion', {  // Node.js server endpoint
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                user_name: username, // Send the user's name or username
                question: mainans,
                answers: JSON.stringify(answers),
                pic_ans: "[]",
                type: catlistselected,
                mix: selectedtypes,
                dirans: dirans,
                navigation: selectedtypes2,
                accessType: accesstype,
                accesslink: accesslink,
                mainimg: mainimg,

                link: QId,
                qno: queno
            })



        })
            .then(response2 => response2.json())
            .then(responseData2 => {



                console.log(responseData2)
                if (responseData2.message) {
                    console.log("Summary saved:", responseData2.message);
                } else if (responseData2.error) {
                    console.error("Error saving summary:", responseData2.error);
                }


                fetch('http://localhost:5000/GetAllQuestionsD', {  // Node.js server endpoint
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({

                        username: username,
                        link: QId,

                    })



                })
                    .then(response => response.json())

                    .then(data => {

                        if (data) {
                            setdrq(data)

                        } else {

                            setdrq([])
                        }




                    })
                    .catch(err => {
                        setdrq([])

                        showAlert("Request failedaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa: " + err.message, "error");

                    })


                fetch('http://localhost:5000/GetAllQuestionsC', {  // Node.js server endpoint
                    method: 'POST',
                    credentials: 'include',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({

                        username: selectedLecturing,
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

                        showAlert("Request failexxxxxxxxxd: " + err.message, "error");

                    })

            })
            .catch(error => {
                console.error("Error sending summary to backend:", error);
            });
    }


    return (
        <Box sx={{ mt: 1, p: 1, overflowY: "scroll" }}>

            <LinearProgress style={{ display: mainloading ? "block" : 'none' }} />
            <PerfectScrollbar style={{ maxHeight: '730px' }}>


                <Box sx={{ mt: .3, p: 1, gap: 1 }}>
                    <Typography>Question :{queno}</Typography>

                    <Typography style={{ fontWeight: 'bolder', fontSize: 'large' }}>{mainans}</Typography>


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
                                                    checked={answersbyuser[ind]}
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
                                                    onChange={(e) => setmultichoice(e.target.value)}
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
                                            </Box>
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



                                            <Stack spacing={2} sx={{ alignItems: 'flex-start' }}>
                                                <Select

                                                    sx={{ minWidth: 200, color: darkMode ? 'white' : 'black' }}

                                                    required
                                                    value={multichoice}
                                                    onChange={(e) => setmultichoice(e.target.value)}

                                                > {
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

                            value={dirans}

                            onChange={(e) => setdirans(e.target.value)}

                            multiline
                            rows={2}
                            sx={{ marginBottom: '20px', mt: 2, bt: 2 }}
                        />

                        <Box sx={{ display: (dirimg == "" || dirimg == null) ? 'none' : 'block', width: "100%", alignContent: 'center', justifyContent: 'center', alignItems: 'center', justifyItems: 'center' }}>
                            <img onClick={() => viewimage(`http://localhost:5000/${dirimg}`)} style={{ borderRadius: '.7rem', marginTop: "10px", width: "150px", height: "100px" }} src={`http://localhost:5000/${dirimg}`} alt="mainimg" />

                        </Box>
                    </Box>
                    <Box sx={{ display: 'flex', mt: 3, alignContent: 'center', justifyContent: 'center', textTransform: 'none' }}>
                        {
                            userst == 0 ?
                                (<Button
                                    disabled={queno != tot}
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
                                </Button>) : (
                                    <Button component={styledLink} to={`/create/${glink}`}

                                        variant="contained" // gives a filled background
                                        color="primary"     // default color, you can change it to "secondary", "success", etc.
                                        sx={{ mt: 1, bgcolor: darkMode ? 'white' : 'black', color: !darkMode ? 'white' : 'black', width: 'max-content', textTransform: 'none' }}
                                    >
                                        Back to Lecture view
                                    </Button>

                                )

                        }




                    </Box>

                </Box>


            </PerfectScrollbar>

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
            </>
        </Box>
    )



}