


import React, { useEffect, useRef } from "react";
import axios from "axios";
import Lightbox from "yet-another-react-lightbox";
import { useQue } from "./QuestionSelectionContext";
import { useQtot } from "./Qtot";
import "yet-another-react-lightbox/styles.css";
import { useGlink } from "./GLink";
import PerfectScrollbar from 'react-perfect-scrollbar'
import { Box, Button, AppBar, IconButton, Container, FormControlLabel, RadioGroup, Snackbar, Alert, InputAdornment, TextField, Menu, ListItem, CircularProgress, Tooltip, Avatar, styled, MenuItem, Typography, Drawer, Checkbox, Radio, LinearProgress, Dialog, DialogTitle, DialogContent, DialogActions } from '@mui/material';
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
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import ErrorOutlineIcon from '@mui/icons-material/ErrorOutline';

import CloseIcon from '@mui/icons-material/Close';


import { useTitltes, TitleProvider } from "./TitleProvider";
import DesChat from "./DesChat";

import SettingsPage from "./Setting";
import { useDarkMode } from "./DarkmodeProvider";
import "./Styles.css";

import { DarkmodeProvider } from "./DarkmodeProvider";
import { indigo } from "@mui/material/colors";
import { useUername } from "./UsernameContext";


export default function Register() {

    const { username, setusername } = useUername()

    const { darkMode } = useDarkMode()
    const g = useNavigate()
    const [password, setPassword] = useState('');
    const [usernamefrom, setusernamefrom] = useState('')
    const [checkingUsername, setCheckingUsername] = useState(false);
    const [checkingepass, setcheckingepass] = useState(false);
    const [usernameValid, setUsernameValid] = useState(null); // null = not checked, true/false = status
    const [passValid, setpassnameValid] = useState(null); // null = not checked, true/false = status
    const [sta, setsta] = useState(0)
    const [lectures, setlectures] = useState([])
    const [selctedlectures, setselctedlectures] = useState([])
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

    })

    useState(() => {
        fetch('http://localhost:5000/getALLLec', {  // Node.js server endpoint
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({




            })



        })
            .then(async (response) => {
                const sta = response.status
                const data = await response.json()

                if (sta == 200) {
                    setlectures((data))






                } else {
                    showAlert(data.message, "error")


                }
            })


            .catch(err => {

                showAlert("Request failed: " + err.message, "error");
                console.log(err)

            })
    }, [])

    useEffect(() => {

        if (sta == 1) {


            fetch('http://localhost:5000/getALLLec', {  // Node.js server endpoint
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({




                })



            })
                .then(async (response) => {
                    const sta = response.status
                    const data = await response.json()

                    if (sta == 200) {
                        setlectures((data))






                    } else {
                        showAlert(data.message, "error")


                    }
                })


                .catch(err => {

                    showAlert("Request failed: " + err.message, "error");
                    console.log(err)

                })
        }
    }, [sta])

    function register() {
        let newarr = []




        fetch('http://localhost:5000/Register', {  // Node.js server endpoint
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },


            body: JSON.stringify({

                username: usernamefrom,
                password: password,
                sta: sta,
                lectures: selctedlectures



            })



        })
            .then(async (response) => {
                const sta = response.status
                const data = await response.json()

                if (sta == 200) {
                    showAlert(data.message, "success")

                    g('/')





                } else {
                    showAlert(data.message, "error")

                }
            })


            .catch(err => {

                showAlert("Request failed: " + err.message, "error");

            })




    }


    const changetheanss = (e, e2) => {

        setselctedlectures((prev) => {
            let updated = [...prev]
            if (updated.includes(e)) {
                updated.splice(updated.indexOf(e), 1)
            } else {
                updated.push(e)

            }


            return updated

        })

    }

    const handleUsernameChange = (e) => {
        const value = e.target.value;

        setCheckingUsername(true);
        setUsernameValid(null);
        setusernamefrom(e.target.value)

        // Simulate async username validation
        setTimeout(() => {
            setCheckingUsername(false);
            // Example logic: username is valid if length > 3
            setUsernameValid(!value.includes(' ') && !(value == null || value == ""));
        }, 1000);
    };


    const handlepasswordchange = (e) => {
        const value = e.target.value;
        setPassword(value)

        setcheckingepass(true);
        setpassnameValid(null);

        // Simulate async username validation
        setTimeout(() => {
            setcheckingepass(false);
            // Example logic: username is valid if length > 3
            setpassnameValid(!value.includes(' ') && value.length > 5)
        }, 300);
    };

    return (
        <Box
            sx={{
                maxWidth: "80%",
                mx: 'auto',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',

                mt: 10,
                p: 3,
                boxShadow: 3,
                borderRadius: 2,
                bgcolor: darkMode ? "black" : '#f9f9f9'
            }}
        >
            <Typography variant="h5" sx={{ mb: 3, textAlign: 'center' }}>
                Regiter to ZERL Qpp
            </Typography>

            <TextField
                fullWidth
                label="Username"
                value={usernamefrom}
                onChange={handleUsernameChange}
                variant="outlined"
                margin="normal"
                InputProps={{
                    endAdornment: (


                        <InputAdornment position="end">
                            {checkingUsername ? (
                                <CircularProgress size={20} />
                            ) : usernameValid === true ? (
                                <CheckCircleOutlineIcon color="success" />
                            ) : usernameValid === false ? (
                                <Tooltip arrow title="Invalid username username must not contain space or can bot be null">

                                    <ErrorOutlineIcon color="error" />
                                </Tooltip>
                            ) : null}
                        </InputAdornment>

                    )
                }}
            />

            <Box sx={{ mr: 'auto' }}>
                <Typography>Assign you as </Typography>
                <RadioGroup name="access" value={sta} onChange={(e) => setsta(e.target.value)}>
                    <FormControlLabel sx={{ mt: 1, width: '100%' }}

                        control={<Radio />}


                        value={0}
                        label={<Typography sx={{ width: '100%' }} >Student</Typography>}

                    />


                    <FormControlLabel sx={{ mt: 1, width: '100%' }}

                        control={<Radio />}


                        value={1}
                        label={<Typography sx={{ width: '100%' }}>Lecture</Typography>}

                    />
                </RadioGroup>
                {
                    sta == 0 ? (
                        <Box>
                            <Typography> Select your lecture(s)</Typography>
                            {
                                lectures.map((val, ind) => (
                                    <>
                                        <Box
                                            sx={{
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'space-between',
                                                p: 1,

                                                borderRadius: '8px',

                                                flexWrap: 'wrap'
                                            }}
                                        >
                                            <FormControlLabel
                                                sx={{ flex: 1, minWidth: '250px' }}
                                                control={<Checkbox />}

                                                checked={selctedlectures[ind]}
                                                onChange={(e) => changetheanss(val.username, ind)}
                                                label={
                                                    <Typography sx={{ wordBreak: 'break-word' }}>
                                                        {val.username}
                                                    </Typography>
                                                }
                                            />

                                        </Box>
                                    </>
                                ))
                            }

                        </Box>
                    ) : (
                        <>
                        </>
                    )
                }

            </Box>



            <TextField
                fullWidth
                label="Password"
                type="password"
                value={password}
                onChange={handlepasswordchange}
                variant="outlined"
                margin="normal"

                InputProps={{
                    endAdornment: (


                        <InputAdornment position="end">
                            {checkingepass ? (
                                <CircularProgress size={20} />
                            ) : passValid === true ? (
                                <CheckCircleOutlineIcon color="success" />
                            ) : passValid === false ? (
                                <Tooltip arrow title="Invalid password. Password must not contain spaces and the should contain more than 5 characters">

                                    <ErrorOutlineIcon color="error" />
                                </Tooltip>
                            ) : null}
                        </InputAdornment>

                    )
                }}
            />

            <Typography component='h5'>Already have account <Typography style={{ textDecoration: 'underline', fontStyle: 'italic' }} component={styledLink} to={"/login"}>Login</Typography></Typography>

            <Button

                onClick={() => register()}

                variant="contained"
                color="primary"
                sx={{ mt: 2, p: 1, width: 'max-content', textTransform: 'none' }}
                disabled={!usernameValid || !passValid}
            >
                Regiter

            </Button>

            <Snackbar open={Openalert} autoHideDuration={6000} onClose={() => setOpenalert(false)}>
                <Alert onClose={() => setOpenalert(true)} severity={AlertSeverity} sx={{ width: '100%' }}>
                    {AlertMessage}
                </Alert>

            </Snackbar>
        </Box>
    );
}