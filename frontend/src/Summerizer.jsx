
import { ArrowBack, ArrowForward } from '@mui/icons-material';
import React, { useEffect, useRef } from "react";
import { Box, Button, AppBar, IconButton, TextField, Menu, ListItem, CircularProgress, Tooltip, Avatar, styled, MenuItem, Typography, Drawer, InputAdornment, Snackbar, Alert } from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import { BrowserRouter as Router, Route, Routes, Link, useParams, useLocation, useNavigate } from 'react-router-dom';
import { useState } from "react";
import SvgIcon from '@mui/material/SvgIcon';
import { FileCopy } from '@mui/icons-material';
import CloseIcon from '@mui/icons-material/Close';
import DesChat from "./DesChat";
import SettingsPage from "./Setting";
import { useDarkMode } from "./DarkmodeProvider";
import "./Styles.css";
import { useTitltes } from "./TitleProvider";

import { DarkmodeProvider } from "./DarkmodeProvider";
import { faL, fas } from "@fortawesome/free-solid-svg-icons";

const styledLink = styled(Link)({
    textDecoration: 'none',
    color: 'inherit',

});




export default function Summerizer() {












    const user = useState(null)
    const { linkId } = useParams()
    const navigate = useNavigate()
    const [indexes, setindexes] = useState(0)

    const [openslidebar, setopenslidebar] = useState(true);
    const drawerWidth = 280
    const { Titles, setTitles } = useTitltes()
    const [titles, settitles] = useState([])

    const [fetched, setfetched] = useState(false)
    const [anchorEl, setAnchorEl] = useState(null);
    const [text, setText] = useState('');
    const [linkid, setlinkid] = useState('')
    const [summaries, setsummaries] = useState([]);
    const [summary, setsummary] = useState('');
    const [title, setTitle] = useState('Summerizer');
    const [blibker, setblibker] = useState(false);
    const [page, setPage] = useState(summaries.length); // 0-indexed
    const userprofileMenu = Boolean(anchorEl)
    const [summerizing, setsummerizing] = useState(false);
    const [inputtext, setinputtext] = useState('');
    const location = useLocation()
    const { darkMode, setDarkMode } = useDarkMode();
    const hasTyped = useRef(false)
    const [AlertMessage, setAlertMessage] = useState('')
    const [AlertSeverity, setAlertSeverity] = useState('success')
    const [Openalert, setOpenalert] = useState(false)


    const [fromfetched, setfromfetched] = useState(false);


    const [currentPage, setCurrentPage] = useState(1);
    const totalPages = 3;

    const goToNext = () => {
        if (currentPage < totalPages) {
            setCurrentPage(prev => prev + 1);
        }
    };

    const goToPrev = () => {
        if (currentPage > 1) {
            setCurrentPage(prev => prev - 1);
        }
    };






    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await fetch('http://localhost:5000/Getsummaries', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ user_name: 'Guest', link: linkId })
                });

                const data = await response.json();

                if (data.length > 0) {
                    const parsedSummary = JSON.parse(data[0]?.summary || '[]');
                    const parsedTitles = JSON.parse(data[0]?.title || '[]');

                    setsummaries(parsedSummary);
                    setPage(parsedSummary.length - 1);
                    settitles(parsedTitles);
                    setinputtext(data[0]?.user_text);
                    setindexes(data[0]?.id)

                    setfetched(true);
                } else {
                    setfetched(false);
                    setsummary('');
                    setinputtext('');
                    setsummaries([]);
                    settitles([]);
                }
            } catch (error) {
                console.error("Error fetching summaries:", error);
            }

            // fetch titles separately
            try {
                const response3 = await fetch('http://localhost:5000/Gettitles', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ user_name: 'Guest' })
                });

                const data3 = await response3.json();
                if (data3.length > 0) {
                    setTitles(data3);
                }
            } catch (error) {
                console.error("Error fetching titles:", error);
            }
        };

        fetchData();
    }, [linkId]);


    useEffect(() => {
        const handler = () => {
            setfetched(false);

            const output = document.getElementById('output')
            if (!output) return

            output.textContent = ""
        }
        const nnnn = document.getElementById('nnnn');

        if (nnnn) {
            nnnn.addEventListener("click", handler);
        }

        return () => {
            if (nnnn) {
                nnnn.removeEventListener("click", handler);
            }
        };
    }, [linkId]); // only run once on mount





    useEffect(() => {


        if (inputtext.length > 5000) {
            setinputtext(inputtext.slice(0, 5000));
            alert("Maximum character limit is 5000 characters.");
        }
    }, [inputtext])



    const handlePrev = () => {
        setPage(prev => (prev > 0 ? prev - 1 : prev));
    };

    const handleNext = () => {
        setPage(prev => (prev < summaries.length - 1 ? prev + 1 : prev));
    };


    const summerize = () => {

        if (location.pathname == "/") {

            fetch('http://localhost:5000/newLink', {  // Node.js server endpoint
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    user_name: 'Guest', // Send the user's name or 'Guest'
                    user_text: inputtext,


                })
            })
                .then(response => response.json())

                .then(responseData => {
                    navigate(`/${responseData.ID}`)
                    setlinkid(responseData.ID)


                    const outputElement = document.getElementById('output');
                    outputElement.textContent = ''; // Clear previous content
                    setsummerizing(true);
                    setblibker(true)
                    fetch('http://localhost:5050/summerize', {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json',
                        },
                        body: JSON.stringify({ text: inputtext })
                    }).then(response => response.json())
                        .then(data => {
                            setTitle(data.title)
                            typer2(data.title, 100)
                            setsummary(data.para);
                            setsummerizing(false);
                            let full_test = data.greetings + "\n" + data.para

                            typer(full_test, 10);


                            fetch('http://localhost:5000/saveSummary', {  // Node.js server endpoint
                                method: 'POST',
                                headers: {
                                    'Content-Type': 'application/json',
                                },
                                body: JSON.stringify({
                                    user_name: 'Guest', // Send the user's name or 'Guest'
                                    original_text: inputtext,
                                    summarized_title: data.title,
                                    summarized_para: full_test,
                                    link: responseData.ID
                                })



                            })
                                .then(response2 => response2.json())
                                .then(responseData2 => {
                                    if (responseData2.message) {
                                        console.log("Summary saved:", responseData2.message);
                                    } else if (responseData2.error) {
                                        console.error("Error saving summary:", responseData2.error);
                                    }
                                })
                                .catch(error => {
                                    console.error("Error sending summary to backend:", error);
                                });

                        })
                        .catch(error => {

                            setblibker(false)
                            typer("I am sorry, I cannot summerize this text. Please try again with a different text.😊 ", 10)
                            setsummary("I am sorry, I cannot summerize this text. Please try again with a different text.😊 ");
                            setsummerizing(false);
                        })

                })
                .catch(error => {
                    console.error("Error sending summary to backend:", error);
                    alert(error)

                });

        } else {

            const outputElement = document.getElementById('output');
            outputElement.innerHTML = ''; // Clear previous content
            setsummerizing(true);
            setblibker(true)
            fetch('http://localhost:5050/summerize', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ text: inputtext })
            }).then(response => response.json())
                .then(data => {
                    setTitle(data.title)
                    typer2(data.title, 100, indexes)
                    setsummary(data.para);
                    setsummerizing(false);
                    let full_test = data.greetings + "\n" + data.para

                    typer(full_test, 10);


                    fetch('http://localhost:5000/saveSummary', {  // Node.js server endpoint
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json',
                        },
                        body: JSON.stringify({
                            user_name: 'Guest', // Send the user's name or 'Guest'
                            original_text: inputtext,
                            summarized_title: data.title,
                            summarized_para: full_test,
                            link: linkId
                        })



                    })
                        .then(response2 => response2.json())
                        .then(responseData2 => {
                            if (responseData2.message) {
                                console.log("Summary saved:", responseData2.message);
                            } else if (responseData2.error) {
                                console.error("Error saving summary:", responseData2.error);
                            }
                        })
                        .catch(error => {
                            console.error("Error sending summary to backend:", error);
                        });

                })
                .catch(error => {

                    setblibker(false)
                    typer("I am sorry, I cannot summerize this text. Please try again with a different text.😊 ", 10)
                    setsummary("I am sorry, I cannot summerize this text. Please try again with a different text.😊 ");
                    setsummerizing(false);
                })

        }


    }



    function typer(text, delay) {

        const outputElement = document.getElementById('output');
        if (!outputElement) return
        outputElement.textContent = ''; // Clear previous content
        let index = 0;

        const intervalId2 = setInterval(() => {

            if (index < text.length) {
                const char = text[index];
                outputElement.textContent += char;
                index++;

            } else {
                clearInterval(intervalId2);
                // Optionally: stop blinking caret
                setblibker(false);

            }

        }, delay); // Now using the passed delay


        const nnnn = document.getElementById('nnnn');
        nnnn.addEventListener('click', () => {
            clearInterval(intervalId2)
            setblibker(false);
            outputElement.textContent = '';
        })
    }


    function typer2(text, delay, ind) {

        const gb = document.getElementById('gb')
        const gb2 = document.getElementById('gb2')
        let intervalId;

        if (location.pathname == "/") {




            if (!gb) return


            gb2.style.display = "block"







            let index = 0;

            intervalId = setInterval(() => {
                if (index < text.length) {
                    const char = text[index];

                    gb.textContent += char;

                    index++;

                } else {
                    alert(`[${JSON.stringify(text)}]`)


                    gb2.style.display = "none"


                    setTitles(
                        (prev) => [
                            { title: JSON.stringify([text]), link: linkId, id: indexes }, ...prev
                        ]
                    )

                    clearInterval(intervalId);
                    // Optionally: stop blinking caret
                    setblibker(false);
                }
            }, delay); // Now using the passed delay

        } else {



            setTitles((prev) => {
                return prev.map((item) => {
                    if (item.id == indexes) {
                        let arrt = []
                        arrt = JSON.parse(item.title)
                        arrt[arrt.length - 1] = text

                        return {
                            ...item,
                            title: JSON.stringify(arrt)
                        }

                    }

                    return item


                })








            })



            setsummaries((prev) => {

                return (
                    [...prev, summary]

                )




            })

            setPage((prev) => prev + 1)














        }



        const nnnn = document.getElementById('nnnn');
        nnnn.addEventListener('click', () => {
            clearInterval(intervalId)

            gb.textContent = '';
        })



    }

    const showAlert = (message, severity) => {
        setAlertMessage(message)
        setAlertSeverity(severity)
        setOpenalert(true)
    }


    async function handlecopy(text) {

        try {
            await navigator.clipboard.writeText(text)
            showAlert("Copied to clipboard", "success")




        } catch (error) {
            alert(error)
        }

    }



    return (
        <Box sx={{ padding: '20px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <h1>Enter or type the text that you want to summerize</h1>
            <TextField
                label="Enter text"
                variant="outlined"
                fullWidth
                value={inputtext}
                onChange={(e) => setinputtext(e.target.value)}
                multiline
                rows={15}
                sx={{ marginBottom: '20px' }}
            />
            <Typography variant="body1" sx={{ marginBottom: '20px', textAlign: 'center' }}>
                word count: {inputtext.length}/1024
            </Typography>

            <Button sx={{ bgcolor: !darkMode ? 'black' : 'white', color: !darkMode ? 'white' : 'black', marginTop: '10px', width: 'max-content', height: '50px', fontSize: '16px', fontWeight: 'bold', borderRadius: '.7rem' }} variant="contained" onClick={() => summerize()} disabled={summerizing || inputtext.length == 0} >


                {summerizing ? (<CircularProgress style={{ color: !darkMode ? 'white' : 'black' }} />)
                    :
                    (<></>)

                }

                <SvgIcon>
                    <path d="M6.71 7.2L7.89 5.1L6.71 3L8.81 4.18L10.91 3L9.74 5.1L10.92 7.2L8.82 6.02L6.71 7.2ZM18.9 14.26L16.8 13.08L17.98 15.18L16.8 17.28L18.9 16.1L21 17.28L19.82 15.18L21 13.08L18.9 14.26ZM21 3L18.9 4.18L16.8 3L17.98 5.1L16.8 7.2L18.9 6.02L21 7.2L19.82 5.1L21 3ZM17.14 10.02L6.15 21L3 17.85L14 6.85L17.14 10.02ZM6.15 19.59L13.7 12.04L11.96 10.3L4.41 17.85L6.15 19.59Z" />
                </SvgIcon>

                {summerizing ? "summerizing" : fetched ? "Re-Summerize" : "summerize"}</Button>

            <div style={{ color: darkMode ? 'white' : 'black', marginTop: '20px' }} variant="h4" >
                <label id="output" style={{ whiteSpace: 'pre-wrap', wordWrap: 'break-word', fontSize: '18px' }}> </label>

                <div style={{ display: blibker ? "inline-block" : 'none' }} className="caret"></div>


            </div>

            <Typography style={{ textAlign: 'left', marginTop: '10px', fontStyle: 'italic' }}>Previously summerized</Typography>

            <Box
                sx={{
                    display: summaries.length == 0 ? 'none' : 'block',
                    border: '1px solid #ccc',
                    padding: 4,
                    borderRadius: 2,
                    textAlign: 'center',
                    width: '100%',
                    margin: 'auto',
                    mt: 4,

                }}
            >


                <Typography variant="h4" mb={2} style={{ textAlign: 'center' }}>
                    {titles[page]}
                </Typography>

                <Typography variant="h6" mb={2}>
                    {summaries[page]?.replace(/\\n/g, '\n').split('\n')[1] ?? ''}
                </Typography>


                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 2 }}>
                    <IconButton onClick={handlePrev} disabled={page === 0}>
                        <ArrowBack />
                    </IconButton>

                    <Typography variant="body1">{`<${page + 1}/${summaries.length}>`}</Typography>

                    <IconButton onClick={handleNext} disabled={page === summaries.length - 1}>
                        <ArrowForward />
                    </IconButton>
                </Box>

                <InputAdornment position='end' style={{ float: 'right' }}>
                    <Tooltip title="Copy" arrow>
                        <IconButton  edge="end" sx={{ color: darkMode ? 'white' : 'black' }} onClick={() => handlecopy(summaries[page]?.replace(/\\n/g, '\n').split('\n')[1] ?? '')}>

                            <FileCopy />
                        </IconButton>
                    </Tooltip>
                </InputAdornment>
            </Box>

            <Snackbar open={Openalert} autoHideDuration={6000} onClose={() => setOpenalert(false)}>
                <Alert onClose={() => setOpenalert(true)} severity={AlertSeverity} sx={{ width: '100%' }}>
                    {AlertMessage}
                </Alert>

            </Snackbar>


        </Box>
    )



}