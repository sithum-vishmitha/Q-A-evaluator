


import React, { useEffect, useRef } from "react";
import axios from "axios";
import Lightbox from "yet-another-react-lightbox";
import { useQue } from "./QuestionSelectionContext";
import { useQtot } from "./Qtot";
import "yet-another-react-lightbox/styles.css";
import { useGlink } from "./GLink";
import PerfectScrollbar from 'react-perfect-scrollbar'
import Login from "./Login";
import { Box, Button, AppBar, IconButton, Container, FormControlLabel, RadioGroup, Snackbar, Alert, TextField, Menu, ListItem, CircularProgress, Tooltip, Avatar, styled, MenuItem, Typography, Drawer, Checkbox, Radio, LinearProgress, Dialog, DialogTitle, DialogContent, DialogActions } from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import { faFileUpload } from "@fortawesome/free-solid-svg-icons";
import { BrowserRouter as Router, Route, Routes, Link, useParams, useNavigate } from 'react-router-dom';
import Select from "@mui/material/Select";
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import { useDqquestions } from "./DQContext ";
import Stack from "@mui/joy/Stack";
import { useCqquestions } from "./CQContext";
import { useState } from "react";
import SvgIcon from '@mui/material/SvgIcon';

import { useLin } from "./ULprovider";

import CloseIcon from '@mui/icons-material/Close';


import { useTitltes, TitleProvider } from "./TitleProvider";
import DesChat from "./DesChat";

import SettingsPage from "./Setting";
import { useDarkMode } from "./DarkmodeProvider";
import "./Styles.css";

import { DarkmodeProvider } from "./DarkmodeProvider";
import { indigo } from "@mui/material/colors";
import { useUername } from "./UsernameContext";
import { useSelectedLecturing } from "./SelectedLectureingContext";


const styledLink = styled(Link)({
    textDecoration: 'none',
    color: 'inherit',

});


export default function QApp() {

    const user = useState(null)
    const { queno } = useQue()
    const { ulpast, setulpast } = useLin()
    const [openslidebar, setopenslidebar] = useState(true);
    const drawerWidth = 280
    const { drq, setdrq } = useDqquestions()
    const { username, setusername } = useUername()
    const { Titles } = useTitltes()
    const [points, setpoints] = useState(1)
    const [UploadPercentage, setUploadPercentage] = useState(0)
    const { tot, settot } = useQtot()


    const [selectedCountry, setselectedCountry] = useState("United States")
    const [answers, setanswers] = useState([])
    const [accesslink, setaccesslink] = useState('')

    const [openimageview, setopenimageview] = useState(false)
    const [imageviewwhat, setimageviewwhat] = useState('')

    const [anchorEl, setAnchorEl] = useState(null);
    const [text, setText] = useState('');

    const [mainans, setmainans] = useState('')
    const [choicesarr, setchoicearr] = useState([])
    const [mainImg, setmainImg] = useState('')
    const [mainimg, setmainimg] = useState('')
    const { QId } = useParams()
    const { glink, setglink } = useGlink()
    const [selectedtypes2, setselectedtypes2] = useState(0)
    const navigate = useNavigate()
    const [sd, setsd] = useState('no')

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
    const [ispublished, setispublished] = useState(0)
    const userprofileMenu = Boolean(anchorEl)
    const [accesstype, setaccesstype] = useState(0)
    const gb = useRef(null)
    const [summerizing, setsummerizing] = useState(false);
    const [inputtext, setinputtext] = useState('');
    const [options, setoptions] = useState([])
    const { darkMode, setDarkMode } = useDarkMode();
    const [catlistselected, setcatlistselected] = useState(0)
    const [AlertMessage, setAlertMessage] = useState('')
    const [AlertSeverity, setAlertSeverity] = useState('success')
    const [Openalert, setOpenalert] = useState(false)






    const showAlert = (message, severity) => {
        setAlertMessage(message)
        setAlertSeverity(severity)
        setOpenalert(true)
    }


    useEffect(() => {



        fetch('http://localhost:5000/ispublished', {  // Node.js server endpoint
            method: 'POST',
            credentials: 'include',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({


                link: QId,

            })



        })
            .then(async responsez => {
                const dataz = await responsez.json()


                if (responsez.status == 200) {


                    setispublished(dataz[0].ispublished)


                } else {
                    showAlert("Invalid", "warning")

                }

            })







            .catch(err => {


            })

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
            .then(async response => {
                const data = await response.json()


                if (response.status == 404 || response.status == 403 || response.status == 401)
                    navigate("/login")















            })







            .catch(err => {

                showAlert("Request failed: " + err.message, "error");

            })


    }, [QId])


    useEffect(() => {

        fetch('http://localhost:5000/GetAll', {  // Node.js server endpoint
            method: 'POST',
            credentials: 'include',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({

                username: username,
                link: QId,
                qno: queno
            })



        })
            .then(async response => {
                const data = await response.json()
                if (response.status == 200) {
                    if (data[0].completed == "yes") {
                        setmainans(data[0].question)
                        setmainImg(data[0].mainimg)

                        setpoints(data[0].points)
                        setcatlistselected(data[0].type)
                        if (data[0].type != 3) {
                            setanswers(JSON.parse(data[0].answers))
                            setchoicearr(JSON.parse(data[0].correctAns))



                        } else {
                            setanswers([])
                        }
                        setselectedtypes(data[0].mix)
                        setselectedtypes2(data[0].navigation)
                        setaccesstype(data[0].accessType)
                        setaccesslink(data[0].accesslink)



                        setpicans(JSON.parse(data[0].pic_ans))

                    } else {
                        setmainans('')
                        setmainImg(data[0].mainimg)

                        setcatlistselected(0)
                        if (data[0].type != 3) {
                            setanswers([])
                            setchoicearr([])



                        } else {
                            setanswers('')
                        }
                        setselectedtypes(0)
                        setselectedtypes2(0)
                        setaccesstype(0)
                        setaccesslink('')



                        setpicans(JSON.parse(data[0].pic_ans))

                    }

                } else {
                    showAlert("Invalid", "warning")
                    navigate('/login')
                }
                setmainloading(false)
            })







            .catch(err => {

                showAlert("Request failed: " + err.message, "error");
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


    }, [queno, QId])



    const addsubimage = async (e, ind) => {

        const file = e.target.files[0];
        const filetype = file?.type;


        if (!file || !filetype.startsWith("image/")) {
            showAlert("Invalid file type. Expected Image", "error");
            return;
        }

        const formData = new FormData();
        formData.append("ind", ind);
        formData.append("file", file);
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
            showAlert(`Upload failed: ${err}`, "error");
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

        {
            "item": "Upload - file"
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
            showAlert(`Upload failed: ${err}`, "error");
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

        setchoicearr((prev) => {
            const arr = [...prev]
            if (e) {
                arr.push(e2)

            } else {
                arr.splice(arr.indexOf(e2), 1)
            }

            return arr


        })



    }

    const changetheanss = (e, e2) => {
        setanswers((prev) => {
            const updated = [...prev]
            updated[e2] = e
            return updated

        })

    }

    const viewimage = (para) => {

        setimageviewwhat(para)
        setopenimageview(true)
    }







    useEffect(() => {


        fetch('http://localhost:5000/GetAllQuestionsD', {  // Node.js server endpoint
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
                    setdrq(await response.json())
                } else {
                    setdrq([])
                    showAlert("Invalid Loging", "Warning")
                    navigate("/login")

                }

            })





            .catch(err => {
                setdrq([])

                showAlert("Request failed: " + err.message, "error");

            })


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


                    setcmq(data)


                } else {

                    showAlert("Invalid user Please login", "warning")
                    setcmq([])
                    navigate("/login")


                }

            })


            .catch(err => {

                showAlert("Request failed: " + err.message, "error");

            })



    }, [QId])


    useEffect(() => {




        setmainloading(true)

        fetch('http://localhost:5000/GetAll', {  // Node.js server endpoint
            method: 'POST',
            credentials: 'include',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({

                username: username,
                link: QId,
                qno: queno
            })



        })
            .then(async (response) => {

                const data = await response.json()

                if (response.status == 200) {
                    setmainans(data[0].question)
                    setmainImg(data[0].mainimg)

                    setcatlistselected(data[0].type)

                    setsd(data[0].completed)


                    if (data[0].type == 3) {
                        setdirans(data[0].answers)
                    } else {
                        setanswers(JSON.parse(data[0].answers))
                    }
                    setpicans(JSON.parse(data[0].pic_ans))





                } else {
                    showAlert("Invalid username", "warning")
                    navigate("/login")

                }

                setmainloading(false)



            })





            .catch(err => {

                showAlert("Request s: " + err.message, "error");
                setmainans('')
                setmainImg('')
                setcatlistselected(0)
                setselectedtypes(0)
                setselectedtypes2(0)
                setaccesstype(0)
                setaccesslink('')
                setanswers([])
                setpicans([])
                setdirans("")
                setmainloading(false)
            })



    }, [queno, QId])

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

                showAlert("Request failed: " + err.message, "error");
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

                showAlert("Request failed: " + err.message, "error");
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

    useEffect(() => {
        if (inputtext.length > 5000) {
            setinputtext(inputtext.slice(0, 5000));

        }
    })


    const addmorequiz = () => {
        setanswers((prev) =>

            [...prev, `Answer${answers.length}`]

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

    function publish() {

        fetch('http://localhost:5000/checkDraft', {  // Node.js server endpoint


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


                    if (data[0].s > 0) {
                        showAlert("Draft questions exist can not published!", "warning")
                        return

                    }

                    fetch('http://localhost:5000/updatedraft', {  // Node.js server endpoint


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


                                setispublished(1)



                            }

                        })
                        .catch(err => {
                            setdrq([])

                            showAlert("Request failed: " + err.message, "error");

                        })





                }

            })
            .catch(err => {
                setdrq([])

                showAlert("Request failed: " + err.message, "error");

            })



    }


    function SaveQuestion() {



        if (points == null || points == "" || points < 0) {
            showAlert("Invalid Points", 'error')
            return
        }
        if (mainans == "" || mainans == null) {
            showAlert("Question required", 'error')
            return
        }

        if (catlistselected == 3 && (dirans == null || dirans == "")) {
            showAlert("Direct answer mosule need direct answer", 'error')
            return
        }

        if (!(catlistselected == 3 || catlistselected ==4)) {

            if (answers.length == 0 || choicesarr.length == 0) {

                showAlert("Answers need full requiremnts. At least one correct answer should in the answers", 'error')
                return
            }
        }












        fetch('http://localhost:5000/SaveQuestion', {  // Node.js server endpoint
            method: 'POST',
            credentials: 'include',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({

                question: mainans,
                answers: JSON.stringify(answers),
                pic_ans: "[]",
                type: catlistselected,

                correctans: JSON.stringify(choicesarr),
                dirans: dirans,

                mainimg: mainimg,

                link: QId,
                qno: queno,
                points: Number(points)
            })



        })
            .then(response2 => response2.json())
            .then(responseData2 => {



                console.log(responseData2)
                if (responseData2.message) {
                    showAlert("Saved", "success");
                } else if (responseData2.error) {
                    showAlert("Not saved :-(", "error");
                }


                fetch('http://localhost:5000/GetAllQuestionsD', {  // Node.js server endpoint
                    method: 'POST',
                    credentials: 'include',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({

                        username: username,
                        link: QId,

                    })



                })
                    .then(async (response) => {
                        if (response.status == 200) {
                            setdrq(await response.json())
                        } else {
                            setdrq([])
                            showAlert("Invalid Loging", "Warning")
                            navigate("/login")

                        }

                    })
                    .catch(err => {
                        setdrq([])

                        showAlert("Request failed: " + err.message, "error");

                    })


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

                        showAlert("Request failed: " + err.message, "error");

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
                    <Typography style={{ fontWeight: 'bolder' }}>Enter the main question below</Typography>
                    <TextField
                        label="Enter text"
                        variant="outlined"
                        fullWidth
                        value={mainans}

                        onChange={(e) => setmainans(e.target.value)}

                        multiline
                        rows={15}
                        sx={{ marginBottom: '20px', mt: 2, bt: 2 }}
                    />
                    <Typography style={{ fontWeight: 'bolder' }}>Add picture for your main question</Typography>
                    <Box sx={{ display: (mainImg == "" || mainImg == null) ? 'none' : 'block', width: "100%", alignContent: 'center', justifyContent: 'center', alignItems: 'center', justifyItems: 'center' }}>

                        <img onClick={() => viewimage(`http://localhost:5000/${mainImg}`)} style={{ width: "150px", height: "100px", borderRadius: '.8rem' }} src={`http://localhost:5000/${mainImg}`} alt="mainimg" />

                    </Box>



                    <Button disabled={ispublished} style={{ textTransform: 'none', marginTop: '1px', backgroundColor: !(mainImg == "" || mainImg == null) ? 'red' : '' }} component="label" role={undefined} variant="contained" tabIndex={-1} startIcon={(mainImg == "" || mainImg == null) ? <CloudUploadIcon /> : <CloseIcon />} >


                        {(mainImg == "" || mainImg == null) ? 'Upload image' : 'Delete image'}
                        {
                            (mainImg == "" || mainImg == null) ?
                                <VHI type="file" onChange={(mainImg == "" || mainImg == null) ? (e) => addQimage(e) : ''} />
                                : (
                                    <VHI type="button" onClick={() => delimg(mainImg, "mainimg")} />
                                )

                        }




                    </Button>


                    <Typography style={{ marginTop: '1%', fontWeight: 'bolder' }}>Enter the question type</Typography>
                    <Box sx={{ display: 'flex', flexDirection: 'row', gap: 0, mt: .2 }}>
                        <Stack spacing={2} sx={{ alignItems: 'flex-start' }}>
                            <Select

                                sx={{ minWidth: 200, color: darkMode ? 'white' : 'black' }}
                                placeholder="Select a pet"
                                name="foo"

                                required
                                value={catlistselected}
                                onChange={(e) => catlistselectedfun(e)}

                            > {
                                    catlist.map((event, index) => {
                                        return (
                                            <MenuItem key={index} value={index} sx={{ display: 'flex', flexDirection: 'row', gap: 1 }}>{event.item}</MenuItem>
                                        );
                                    })
                                }

                            </Select>
                        </Stack>
                    </Box>

                    <Box sx={{ mt: 2, display: catlistselected == 3 ? 'none' : 'flex', flexDirection: 'column' }}>
                        <Typography sx={{ mb: 1, fontWeight: 'bolder' }} >  Enter the Answer Choices (You can select more answers than one except direct answer model)</Typography>

                        {
                            answers.map((val, ind) => (
                                <>
                                    <Box sx={{ display: 'flex', flexDirection: 'row' }}>


                                        <FormControlLabel sx={{ mt: 0, width: '100%' }}

                                            control={<Checkbox />}


                                            onChange={(e) => changetheans(e.target.checked, ind)}
                                            checked={choicesarr.includes(ind)}
                                            label={<TextField sx={{ width: '100%' }} onChange={(e) => changetheanss(e.target.value, ind)} value={val}></TextField>}

                                        />
                                        <Button disabled={ispublished} style={{ backgroundColor: !(picans[ind] == "" || picans[ind] == null || picans[ind] == "NULL") ? 'red' : '', textTransform: 'none', marginTop: '1px', height: '50px', width: 'max-content' }} component="label" role={undefined} variant="contained" tabIndex={-1} startIcon={(picans[ind] == "" || picans[ind] == null || picans[ind] == "NULL") ? <CloudUploadIcon /> : <CloseIcon />} >

                                            {(picans[ind] == "" || picans[ind] == null || picans[ind] == "NULL") ? 'Upload image' : 'Delete image'}
                                            {
                                                (picans[ind] == "" || picans[ind] == null || picans[ind] == "NULL") ?
                                                    <VHI type="file" onChange={(picans[ind] == "" || picans[ind] == null || picans[ind] == "NULL") ? (e) => addsubimage(e, ind) : ''} />
                                                    : (
                                                        <VHI type="button" onClick={() => delimg2(picans[ind], ind)} />
                                                    )

                                            }



                                        </Button>


                                        <Tooltip title="Delete" arrow>
                                            <IconButton>

                                                <IconButton onClick={(e) => closebtn(ind)} sx={{ mt: 0, float: 'right' }}>
                                                    <CloseIcon />
                                                </IconButton>
                                            </IconButton>
                                        </Tooltip>

                                    </Box>
                                </>




                            ))
                        }



                        <Button disabled={ispublished} onClick={() => addmorequiz()} sx={{ mt: 1, bgcolor: darkMode ? 'white' : 'black', color: !darkMode ? 'white' : 'black', width: 'max-content' }}>+ Add</Button>
                    </Box>





                    <Box sx={{ mt: 2, display: catlistselected != 3 ? 'none' : 'flex', flexDirection: 'column' }}>
                        <Typography>Enter the Answer Choices (You can select more answers than one except direct answer model)</Typography>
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
                        <Button style={{ textTransform: 'none', backgroundColor: !(dirimg == "" || dirimg == null) ? 'red' : '', marginTop: '1px', height: '50px', width: 'max-content' }} component="label" role={undefined} variant="contained" tabIndex={-1} startIcon={(dirimg == "" || dirimg == null) ? <CloudUploadIcon /> : <CloseIcon />} >
                            {(dirimg == "" || dirimg == null) ? 'Upload image for direct answer' : 'Delete image'}
                            {
                                (dirimg == "" || dirimg == null) ?
                                    <VHI type="file" onChange={(dirimg == "" || dirimg == null) ? (e) => dirimgup(e) : ''} />
                                    : (
                                        <VHI type="button" onClick={() => delimg(dirimg, "dir_pic")} />
                                    )

                            }


                        </Button>


                        <Box sx={{ display: (dirimg == "" || dirimg == null) ? 'none' : 'block', width: "100%", alignContent: 'center', justifyContent: 'center', alignItems: 'center', justifyItems: 'center' }}>
                            <img onClick={() => viewimage(`http://localhost:5000/${dirimg}`)} style={{ borderRadius: '.7rem', marginTop: "10px", width: "150px", height: "100px" }} src={`http://localhost:5000/${dirimg}`} alt="mainimg" />

                        </Box>


                    </Box>
                    <Box sx={{ mt: 2, display: 'flex', flexDirection: 'column' }}>

                        <Typography sx={{ mb: 1, fontWeight: 'bolder' }} >  Enter the  points</Typography>
                        <TextField
                            label="Enter points"
                            variant="outlined"
                            fullWidth
                            value={points}
                            onChange={(e) => setpoints(e.target.value)}
                            type="number"

                            inputProps={{ min: 1 }}
                            sx={{ marginBottom: '20px', mt: 2 }}
                        />
                    </Box>

                    <Box sx={{ display: 'flex', justifyContent: 'center', gap: 1, alignItems: 'center', p: 1, flexDirection: 'row', width: '100%', height: 'max-content' }}
                    >


                        <Button disabled={tot + 1 == 1 || ispublished} onClick={() => SaveQuestion()} variant="contained" sx={{ mt: 1, width: 'max-content', textTransform: 'none' }}> {sd == 'no' ? 'Save question' : 'Edit  question'} </Button>

                        <Button component={styledLink} to={`/lec/view/${QId}`} sx={{ mt: 1, bgcolor: darkMode ? 'white' : 'black', color: !darkMode ? 'white' : 'black', width: 'max-content', textTransform: 'none' }}>View Question as stuedent</Button>
                        <Button variant="contained" onClick={() => publish()} sx={{ mt: 1 }}>Publish quiz </Button>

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