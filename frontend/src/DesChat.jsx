import React, { useEffect } from "react";
import { Box, Button, AppBar, IconButton, TextField, Menu, ListItem, CircularProgress, Tooltip, Avatar, styled, MenuItem, Typography, Drawer } from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import { BrowserRouter as Router, Route, Routes, Link } from 'react-router-dom';
import { useState } from "react";
import SvgIcon from '@mui/material/SvgIcon';
import CloseIcon from '@mui/icons-material/Close';
import SettingsPage from "./Setting";
import { useDarkMode } from "./DarkmodeProvider";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faArrowUp } from '@fortawesome/free-solid-svg-icons'
import "./Styles.css";

import { DarkmodeProvider } from "./DarkmodeProvider";
const styledLink = styled(Link)({
    textDecoration: 'none',
    color: 'inherit',

});

export default function DesChat() {

    const user = useState(null)
    const [openslidebar, setopenslidebar] = useState(true);
    const drawerWidth = 280

    const [anchorEl, setAnchorEl] = useState(null);
    const [text, setText] = useState('');
    const [summary, setsummary] = useState('');
    const [title, setTitle] = useState('Summerizer');
    const [blibker, setblibker] = useState(false);

    const userprofileMenu = Boolean(anchorEl)
    const [summerizing, setsummerizing] = useState(false);
    const [inputtext, setinputtext] = useState('');
    const { darkMode, setDarkMode } = useDarkMode();

    useEffect(() => {
        if (inputtext.length > 2000) {
            setinputtext(inputtext.slice(0, 2000));
            alert("Maximum character limit is 2000 characters.");
        }
    })

    const summerize = () => {
        const outputElement = document.getElementById('output');
        outputElement.innerHTML = ''; // Clear previous content
        setsummerizing(true);
        setblibker(true)
        fetch('http://localhost:5050/createdes', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ text: inputtext })
        }).then(response => response.json())
            .then(data => {

                setsummary(data.answer);
                setsummerizing(false);
                let arrnged2 = ""


                let arr1 =  "\n<h5>" + data.greetings + "</h5>\n"
                let arranged2 = "\nAs a summary "
                let arranged1 = "\n<h2>" + data.error + "</h2>\n"
                
                data.answer['source'].forEach(element => {

                    if ((element['source'] == 'wikipedia')) {
                        if (element['summary']) {

                            arranged1 += element['summary']
                            arranged2 += element['last_para']

                        }
                    }

                    if ((element['source'] == 'DuckDuckGo')) {
                        let tg = 0

                        element['results'].forEach(element2 => {

                            if (element2['title']) {
                                if (tg == 0) {
                                    arrnged2 += ("More sources I searched\n" + element2["title"] + ": " + element2["snippet"] + "\n")
                                } else {
                                    arrnged2 += ("<strong>" + element2["title"] + "</strong>" + ": " + element2["snippet"] + "\n")
                                }

                                tg++

                            }


                        });




                    }

                })



                typer(arr1, 10, () => {
                    typer(arranged1, 10, () => {
                        typer(arranged2, 10)
                    })
                })


                // console.log(arrnged2)
                //typer(arrnged2, 10)







            })
            .catch(error => {

                alert(error)
                typer("I am sorry, I cannot summerize thismm text. Please try again with a different text.😊 " + (error), 10)
                setsummary("I am sorry, I cannot summerize this text. Please try again with a different text.😊 ");
                setsummerizing(false);
            })
    }

    function typer(rawText, delay, callback) {
        const outputElement = document.getElementById('output');


        rawText = rawText.replace(/<strong>(.*?)<\/strong>/g, '<b>$1</b>');

        const tempDiv = document.createElement('div');
        tempDiv.innerHTML = rawText;

        const charQueue = [];

        function walk(node, parentTag = null) {
            if (node.nodeType === Node.TEXT_NODE) {
                for (const char of node.textContent) {
                    charQueue.push({ char, tag: parentTag });
                }
            } else if (node.nodeType === Node.ELEMENT_NODE) {
                  let    tagName = node.tagName
              
              
                     const isSupported = ['b', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6'].includes(tagName);
                const currentTag = isSupported ? tagName : null;
                for (const child of node.childNodes) {
                    walk(child, currentTag);
                }
            }
        }

        walk(tempDiv);

        let index = 0;
        const intervalId = setInterval(() => {
            if (index < charQueue.length) {
                const { char, tag } = charQueue[index];

                if (tag === 'b') {
                    const lastChild = outputElement.lastChild;
                    if (!lastChild || lastChild.tagName !== 'B') {
                        const bold = document.createElement('b');
                        bold.textContent = char;
                        outputElement.appendChild(bold);
                    } else {
                        lastChild.textContent += char;
                    }
                } else if (['h1', 'h2', 'h3', 'h4', 'h5', 'h6'].includes(tag)) {
                    const lastChild = outputElement.lastChild;
                    if (!lastChild || lastChild.tagName.toLowerCase() !== tag) {
                        const heading = document.createElement(tag);
                        heading.textContent = char;
                        outputElement.appendChild(heading);
                    } else {
                        lastChild.textContent += char;
                    }
                } else {
                    outputElement.innerHTML += char;
                }

                index++;
            } else {
                clearInterval(intervalId);
                if (typeof setblibker === 'function') setblibker(false);
                if (typeof callback === 'function') callback();  // ✅ Run next function
            }
        }, delay);
    }




    return (
        <Box sx={{ padding: '20px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <h1>Tell me Title that you want to genrate an artical</h1>
            <TextField
                label="Enter text"
                variant="outlined"
                fullWidth
                value={inputtext}
                onChange={(e) => setinputtext(e.target.value)}
                multiline
                rows={3}
                sx={{ marginBottom: '20px' }}
            />
            <Typography variant="body1" sx={{ marginBottom: '20px', textAlign: 'center' }}>
                word count: {inputtext.length}/100
            </Typography>

            <Button sx={{ bgcolor: !darkMode ? 'black' : 'white', color: !darkMode ? 'white' : 'black', marginTop: '10px', width: 'max-content', height: '50px', fontSize: '16px', fontWeight: 'bold', borderRadius: '.7rem' }} variant="contained" onClick={() => summerize()} disabled={summerizing || inputtext.length == 0} >


                {summerizing ? (<CircularProgress style={{ color: !darkMode ? 'white' : 'black' }} />)
                    :
                    (<></>)

                }



                <FontAwesomeIcon style={{ display: !summerizing ? 'block' : 'none' }} icon={faArrowUp} />
                &nbsp;
                {summerizing ? "Generating" : "Ask"}</Button>

            <div style={{ color: darkMode ? 'white' : 'black', marginTop: '20px' }} variant="h4" >
                <label id="output" style={{ whiteSpace: 'pre-wrap', wordWrap: 'break-word', fontSize: '18px' }}></label>

                <div style={{ display: blibker ? "inline-block" : 'none' }} className="caret"></div>


            </div>
        </Box>
    )
}