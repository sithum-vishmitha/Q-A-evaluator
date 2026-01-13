import React, { useEffect, useRef } from "react";

import 'swiper/css/pagination';
import 'swiper/css/navigation';
import { motion, AnimatePresence, scale, warning } from 'framer-motion'
import { FaTrash, FaUser } from 'react-icons/fa'; // Font Awesome Trash icon
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import AssignmentIcon from '@mui/icons-material/Assignment';

import CancelIcon from '@mui/icons-material/Cancel';

import ViewProLec from "./ViewProLec";

import { useQtot, QtotSelection } from "./Qtot";
import { ArrowBack, ArrowForward, AssistantSharp } from '@mui/icons-material';
import { useSelectedLecturing, SelectedLectureing } from "./SelectedLectureingContext";
import Students from "./Students";
import PerfectScrollbar from 'react-perfect-scrollbar'
import { FaQuestionCircle } from "react-icons/fa"; // FontAwesome
import ViewQAppforLec from "./ViewQAppforLec";
import ArrowUpwardIcon from '@mui/icons-material/ArrowUpward';
import { useGlink, GlinkSelection } from "./GLink";
import SchoolIcon from '@mui/icons-material/School';
import { useUerst, UserstSlection } from "./UserstContext";
import Register from "./Register";
import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward';
import ImageUpload from "./sampleapp";
import { Code, Brain, Hospital } from 'lucide-react';
import ViewProStu from "./ViewProStu";
import AddIcon from '@mui/icons-material/Add';
import { Box, Button, AppBar, IconButton, Container, FormControlLabel, Grid, Snackbar, RadioGroup, Divider, TextField, Menu, ListItem, CircularProgress, Tooltip, Avatar, styled, MenuItem, Typography, Drawer, Checkbox, Radio, Alert, Dialog, DialogTitle, DialogActions, DialogContent, LinearProgress } from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import { useSeesionContextShuffke, SeesionContextshufflesele } from "./SeesionContextshuffle";
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, Navigation } from 'swiper/modules';
import { faFileUpload } from "@fortawesome/free-solid-svg-icons";
import { BrowserRouter as Router, Route, Routes, Link, useParams, useNavigate, useLocation, BrowserRouter } from 'react-router-dom';
import Select from "@mui/material/Select";
import { useUername, UsernameSlection } from "./UsernameContext";
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import Stack from "@mui/joy/Stack";
import { useState } from "react";
import SvgIcon from '@mui/material/SvgIcon';
import { Cqquestions, useCqquestions } from "./CQContext";
import ViewQApp from "./ViewQApp";
import { SeesionContextsele, useSeesionContext } from "./SeesionContext";
import QApp from "./QApp";
import CloseIcon from '@mui/icons-material/Close';
import { useDqquestions, Dqquestions } from "./DQContext ";


import { useTitltes, TitleProvider } from "./TitleProvider";
import DesChat from "./DesChat";

import SettingsPage from "./Setting";
import { useDarkMode } from "./DarkmodeProvider";
import "./Styles.css";
import { useQue, QuestionSelection } from "./QuestionSelectionContext";
import { Ulprovder, useLin } from "./ULprovider";

import { DarkmodeProvider } from "./DarkmodeProvider";
import Login from "./Login";
import axios from "axios";
import * as pdfjsLib from 'pdfjs-dist/build/pdf';
import pdfWorker from 'pdfjs-dist/build/pdf.worker.entry';

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorker;


const styledLink = styled(Link)({
  textDecoration: 'none',
  color: 'inherit',

});


function App() {


  const [openslidebar, setopenslidebar] = useState(true);
  const drawerWidth = 280
  const { Titles } = useTitltes()
  const { cmq } = useCqquestions()

  const { queno, setqueno } = useQue()
  const [lectureQuizes, setlectureQuizes] = useState([])
  const loc = useLocation()
  const { selectedLecturing, setselectedLecturing } = useSelectedLecturing()

  const { userst, setuserst } = useUerst()

  const {shufarr, setshufarr}  = useSeesionContextShuffke()
  const [mylectures, setmylectures] = useState([])

  const [selectedCountry, setselectedCountry] = useState("United States")
  const [totalpoints, settotalpoints] = useState(0)
  const [answers, setanswers] = useState([])
  const navigate = useNavigate()
  const [accesslink, setaccesslink] = useState('')
  const [quizdata, setquizdata] = useState([])
  const [attemts, setattemts] = useState(1)
  const [takes, settakes] = useState([])
  const [anchorEl, setAnchorEl] = useState(null);
  const [text, setText] = useState('');

  const { tot, settot } = useQtot()
  const [openAichat, setopenChat] = useState(false)
  const { ulpast, setulpast } = useLin()
  const [extractedJSON, setextractedJSON] = useState(false)
  const [fethalldr, setfethalldr] = useState([])
  const [fethallcom, setfethallcom] = useState([])
  const [mainans, setmainans] = useState('')
  const [timinmin, settiminmin] = useState(0)
  const [selectedLecture, setselectedLecture] = useState('')
  const [timed2, settimed2] = useState(0)
  const [selectedtypes2, setselectedtypes2] = useState(0)
  const [summary, setsummary] = useState('');
  const [sta, setsta] = useState('')
  const [stuterms, setstuterms] = useState([])
  const [AIque, setAIque] = useState('')
  const [AIcomment, setAIcomment] = useState('')
  const [isquizbymyself, setisquizbymyself] = useState(false)
  const [title, setTitle] = useState('Summerizer');
  const { sessionsta } = useSeesionContext()
  const [AIprompt, setAIprompt] = useState('')

  const { drq, setdrq } = useDqquestions()
  const [blibker, setblibker] = useState(false);
  const [selectedtypes, setselectedtypes] = useState(0)
  const userprofileMenu = Boolean(anchorEl)
  const [accesstype, setaccesstype] = useState(0)
  const [timed, settimed] = useState(0)
  const { username, setusername } = useUername()
  const [openChat2, setopenChat2] = useState(false)
  const [jsonfiledata, setjsonfiledata] = useState('')

  const gb = useRef(null)
  const { QId } = useParams()
  const [quizes, setquizes] = useState([])

  const { glink, setglink } = useGlink()

  const [quizname, setquizname] = useState('')

  const [summerizing, setsummerizing] = useState(false);
  const [inputtext, setinputtext] = useState('');
  const [options, setoptions] = useState([])
  const { darkMode, setDarkMode } = useDarkMode();
  const [aicreating, setaicreating] = useState(false)
  const [catlistselected, setcatlistselected] = useState(0)
  const [AlertMessage, setAlertMessage] = useState('')
  const [AlertSeverity, setAlertSeverity] = useState('success')
  const [Openalert, setOpenalert] = useState(false)
  const [quecom, setquecom] = useState([])
  const [jsonfilesta, setjsonfilesta] = useState(0)



  const showAlert = (message, severity) => {
    setAlertMessage(message)
    setAlertSeverity(severity)
    setOpenalert(true)
  }


  useEffect(() => {
    if (queno && takes && glink) {




      let ty;





      if (takes.length > 0) {

        fetch('http://localhost:5000/getquizsta', {  // Node.js server endpoint
          method: 'POST',
          credentials: 'include',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({

            username: username,
            link: glink,
            take: takes[0]?.term

          })



        })
          .then(async (response) => {
            const sta = response.status
            const data = await response.json()


            if (sta == 200) {

              ty = setTimeout(() => {

              }, 500);



              setquecom(data.map((item) => item.qno));




            }


          })


          .catch(err => {

            showAlert("Request failed1: " + err.message, "error");

          })
      }


      return (clearTimeout(ty))


    }
  }, [queno, takes, glink])

  async function sendtoAI() {

    setaicreating(true)

    const response = await fetch('http://localhost:5050/generatequestion', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        userprompt: AIprompt,
        pdfprompt: text


      })
    });

    if (!response.ok) throw new Error(` API failed for qno `);

    const zs = await response.json();
    if (1) {
      async function run() {
        const vb = await zs.questions
        setAIque(vb);  // Waits for setAIque to finish
        create(vb);                      // Runs after setAIque completes
      }

      run();

      console.log("......................")
      console.log(zs.questions)
      console.log("..............")
      console.log(zs)

    } else {
      setAIcomment("Error")
    }


    setaicreating(false)
  }


  useEffect(() => {


    if (userst == 0) {
      if (glink != "") {

        fetch('http://localhost:5000/GetAllquizdata', {  // Node.js server endpoint
          method: 'POST',
          credentials: 'include',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({


            link: glink,


          })



        })
          .then(async (response) => {



            if (response.status == 200) {


              const data = await response.json()
              setquizdata(data[0])



            } else {

              showAlert("Invalid", "error");
            }

          })


          .catch(err => {

            showAlert("Request : " + err.message, "error");



          })








      }

    }








  }, [glink, userst])


  useEffect(() => {

    if (glink && queno) {
      fetch('http://localhost:5000/GetTotalPoints', {  // Node.js server endpoint
        method: 'POST',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({


          link: glink,


        })



      })
        .then(async (response) => {



          const data = await response.json()
          if (response.status == 200) {


            settotalpoints(data[0].tp)



          } else {

            showAlert("Invalid", "error");
          }

        })


        .catch(err => {

          showAlert("Request : " + err.message, "error");



        })

    }

  }, [glink, queno])

  function delquiz() {
    fetch('http://localhost:5000/DelQuiz', {  // Node.js server endpoint
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({

        username: username,
        link: glink

      })



    })
      .then(async (response) => {
        const sta = response.status
        const data = await response.json()

        if (sta == 200) {
          showAlert(data.message, "warning")


          navigate("/")


        }
      })


      .catch(err => {

        showAlert("Request failed1: " + err.message, "error");

      })
  }

  useEffect(() => {




    if (loc.pathname.split("/")[1] == "view" || loc.pathname.split("/")[1] == "create" || loc.pathname.split("/")[2] == "view") {
      fetch('http://localhost:5000/Gettot', {  // Node.js server endpoint

        method: 'POST',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({

          username: username,
          link: glink

        })



      })
        .then(response => response.json())

        .then(data => {

          settot(data[0].cou)







        })
        .catch(err => {

          showAlert("Request kkkkkk: " + err.message, "error");
          settot(1)

        })




    }





  }, [glink, queno])


  useEffect(() => {





    if (username) {



      if (loc.pathname == "/") {






        fetch('http://localhost:5000/getAlltermdataforstuforapp', {  // Node.js server endpoint

          method: 'POST',
          credentials: 'include',
          headers: {
            'Content-Type': 'application/json',
          },



        })
          .then(response => response.json())

          .then(data => {

            setstuterms(data)








          })
          .catch(err => {

            showAlert("Request kkkkkk: " + err.message, "error");
            settot(1)

          })
      }

    }



  }, [username, userst, loc])



  function uploadpdf(e) {
    const file = e.target.files[0]

    if ((file.type).split("/")[1] != "pdf") {
      showAlert("Invalid format", 'warning')
      return

    }









    const extractText = async () => {
      const reader = new FileReader();
      reader.onload = async function () {
        const typedArray = new Uint8Array(reader.result);
        const pdf = await pdfjsLib.getDocument({ data: typedArray }).promise;

        let fullText = '';
        for (let i = 1; i <= pdf.numPages; i++) {
          const page = await pdf.getPage(i);
          const content = await page.getTextContent();
          const pageText = content.items.map((item) => item.str).join(' ');
          fullText += pageText + '\n';
        }

        setText(fullText);
      };
      reader.readAsArrayBuffer(file);
    };


    extractText()








  }






  useEffect(() => {






    fetch('http://localhost:5000/Isteacherorstu', {  // Node.js server endpoint
      method: 'POST',
      credentials: 'include',
      headers: {
        'Content-Type': 'application/json',
      },




    })
      .then(response => response.json())

      .then(data => {
        setuserst(data[0].sta)

        if (data[0].sta == 0) {

          fetch('http://localhost:5000/gettakes', {  // Node.js server endpoint
            method: 'POST',
            credentials: 'include',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({




            })



          })

            .then(async (responses) => {
              const sta = responses.status
              const datab = await responses.json()


              if (sta == 200) {
                settakes(datab)




              }
            })


            .catch(err => {

       
              showAlert("Request failed2: " + err.message, "error");

            })


        }







      })
      .catch(err => {

        showAlert("Request failssssssssssssed: " + err.message, "error");
        settot(0)

      })






  }, [username])







  function addnewques() {

    fetch('http://localhost:5000/newquestion', {  // Node.js server endpoint
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({

        username: username,
        link: glink,
        qno: (tot + 1)

      })



    })

      .then(async (response) => {
        const sta = response.status
        const data = await response.json()


        if (sta == 200) {
          setdrq(data)
          settot((prev) => prev + 1)
        }
      })


      .catch(err => {

        showAlert("Request failed3: " + err.message, "error");

      })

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


  const summariespic = [

    {
      "pic": "/images/aaaaaa.jpg",
      "title": "Create Quizes by your self",
      "des": `Step into a world where curiosity meets creativity. Our app is designed to help you generate insightful, engaging, and thought-provoking questions for quizzes, surveys, learning tools, and more. Whether you're a teacher crafting a lesson, a content creator designing an interactive experience, or just someone who loves sparking meaningful conversations, Quiztion is your go-to platform. With the power of AI, you’ll create questions that challenge minds and inspire learning—in seconds. Ready to make your quiz legendary? Let’s get questioning! `

    },

    {
      "pic": "/images/jsonpic.png",
      "title": "Create Quizes  by uploading JSON",
      "des": `Already have a quiz ready? Simply upload your questions in JSON format and let our system do the heavy lifting. Whether you're working with multiple-choice, true/false, or custom logic-based questions, our platform instantly reads your structured file and generates an interactive quiz experience in seconds. Fast, accurate, and built for creators who love control.
Perfect for developers, educators, and power users who want precision and speed—just plug in and play!`


    },

    {
      "pic": "/images/zz.png",
      "title": "Create Quizes  using AI by just uploading pdf!",
      "des": `Crafting quizzes has never been easier—or more exciting. With our Quiz by AI feature, simply choose a PDF and upload it then let artificial intelligence instantly generate customized questions tailored to your needs. Whether you're a teacher designing assessments, a developer building interactive content, or just someone up for some brain-teasing fun, our intelligent system delivers fast, engaging, and scalable quizzes in a single click.
Perfect for classrooms 🏫, websites 💻, trivia nights 🎉, and study sessions 📚—no prep, just play!`


    }

  ]



  const handledg = () => {
    setsta("myself")
    if (openAichat)
      setopenChat(false)
    setisquizbymyself(true)

  }



  const handledg2 = () => {
    setsta("AI")

    setopenChat(true)
    setisquizbymyself(true)

  }


  const handledg3 = () => {
    setsta("JSON")

    setopenChat(false)
    setisquizbymyself(true)

  }


  const handledgstudent = (ind) => {


    setopenChat2(true)
    setselectedLecture(mylectures[ind].lectures)
    setselectedLecturing(mylectures[ind].lectures)

    fetch('http://localhost:5000/GetAllLecturesquizes', {  // Node.js server endpoint
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({

        username: mylectures[ind].lectures,

      })



    })
      .then(async (response) => {
        const status = response.status
        const data = await response.json()


        if (status == 200) {

          setlectureQuizes(data)
          console.log(data)

        } else {
          showAlert("Error ", "error")
        }




      })


      .catch(err => {

        showAlert("Request failed4: " + err.message, "error");

      })


  }





  const [page, setPage] = useState(0); // 0-indexed
  const handlePrev = () => {
    setPage(prev => (prev > 0 ? prev - 1 : prev));
  };

  const uploadJSONFile = (e) => {


    setjsonfiledata('')

    const file = e.target.files[0]

    if (!file || !file.type.split("/")[1] == 'json') {
      showAlert("Invalid file type expected only JSON files", "warning")
      return
    }


    setjsonfilesta(1)


    const filereader = new FileReader()
    filereader.onload = async (event) => {
      try {
        const json = JSON.parse(event.target.result)
        setjsonfiledata(json)
        setjsonfilesta(0)
      } catch (err) {
        showAlert("Error" + err, "error")
        setjsonfilesta(0)
      }
    }


    filereader.readAsText(file)
  }
  useEffect(() => {

    let fg

    fg = setInterval(() => {


      setPage(prev =>

        (prev + 1) % summariespic.length);





    }, 6000);



    return () => clearInterval(fg); // Cleanup on unmount

  }, [])
  const handleNext = () => {
    setPage(prev => (prev < summariespic.length - 1 ? prev + 1 : prev));
  };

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






  useEffect(() => {



    if (loc.pathname == "/") {

      setopenChat(false)
      fetch('http://localhost:5000/GetAllQuizes', {  // Node.js server endpoint
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({

          username: username,

        })



      })
        .then(response => response.json())

        .then(data => {

          if (data) {

            setquizes((data))


          }




        })
        .catch(err => {

          showAlert("5: " + err.message, "error");

        })

      fetch('http://localhost:5000/GetAllLectures', {  // Node.js server endpoint
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({

          username: username,

        })



      })
        .then(async (response) => {
          const status = response.status
          const data = await response.json()

          if (status == 200) {
            setmylectures(data)


          } else {
            showAlert("Error ", "error")
          }

        })


        .catch(err => {

          showAlert("Request failed6: " + err.message, "error");

        })






    }

  }, [loc, username])


  useEffect(() => {
    if (loc.pathname.split("/")[1] == "view" || loc.pathname.split("/")[1] == "create" || loc.pathname.split("/")[2] == "view") {
      setglink(loc.pathname.split('/')[2])
    }


  }, [loc])
  const catlistselectedfun = (e) => {

    setcatlistselected(e.target.value)

  }


  async function create(vb) {



    if (sta == "AI") {
      if (AIprompt == "") {
        showAlert("Please ask soomething from AI", "warning")
        return
      }


      if (AIcomment == "Error") {
        showAlert("Unable Genrate quiz ", "error")
        return
      }


    }

    if (quizname == "") {
      showAlert("Invalid quizname", "warning")
      return
    }

    if (timed == 1 && timinmin == "") {
      showAlert("Invalid duration", "warning")
      return
    }


    if (sta == "JSON" && (jsonfiledata == "" || jsonfiledata == null)) {
      showAlert("No JSON file data found", "warning")
      return
    }



    fetch('http://localhost:5000/Createquiz', {  // Node.js server endpoint
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({

        username: username,

        quizname: quizname,
        accesstype: selectedtypes,
        accesslink: accesslink,
        navigation: selectedtypes2,
        timinmin: timinmin,
        attemts: attemts,
        attemptstatus: timed2









      })



    })
      .then(async (response) => {
        const status = response.status
        const data = await response.json()


        if (!response.ok) {
          showAlert(data.message || 'Something went wrong.', 'error');
        } else {
          if (status == 200) {



            if (sta == 'JSON') {


              try {

                setjsonfilesta(2)
                await axios.post("http://localhost:5000/upload-quiz",
                  {
                    quizData: jsonfiledata,
                    link: data.link
                  }
                )
                setjsonfilesta(0)
                showAlert("Success Navigating to quiz :-)", "success")
                navigate(`/create/${data.link}`)
                setisquizbymyself(false)
              } catch (error) {
                setjsonfilesta(2)
                showAlert(error.message, "error")
              }


            } else if (sta == "AI") {


              try {

                setjsonfilesta(2)
                await axios.post("http://localhost:5000/upload-quiz",
                  {
                    quizData: vb,
                    link: data.link
                  }
                )
                setjsonfilesta(0)
                showAlert("Success Navigating to quiz :-)", "success")
                navigate(`/create/${data.link}`)
                setisquizbymyself(false)
              } catch (error) {
                setjsonfilesta(2)
                showAlert(error.message, "error")
              }


            } else {
              showAlert("Success Navigating to quiz :-)", "success")
              navigate(`/create/${data.link}`)
              setisquizbymyself(false)

            }




            navigate(`/create/${data.link}`)
            setisquizbymyself(false)

          }


        }
      })
      .catch((err) => {
        showAlert(err || "error", "error")
      })



  }


  const typesselectedfun = (e) => {

    setselectedtypes(e)
  }


  const typesselectedfun2 = (e) => {

    setselectedtypes2(e)
  }


  const handleCountryChange = (e) => {
    setselectedCountry(e.target.value);

  };


  useEffect(() => {

    let timeoutId;
    fetch('http://localhost:5000/Getuserevery', {  // Node.js server endpoint

      method: 'POST',
      credentials: 'include', // ✅ Send session cookie,
      headers: {
        'Content-Type': 'application/json',
      },



    })
      .then(async (response) => {
        const sta = response.status
        const data = await response.json()


        if (sta == 200) {
          setusername(data.username)



        } else {
          if (loc.pathname != '/register' || loc.pathname != '/login') {
            showAlert("Please login", "warning")

            navigate("/login")

          }

        }
      })


      .catch(err => {

        showAlert("Request failed7: " + err.message, "error");

      })

    return () => {
      clearTimeout(timeoutId);
      console.log('Timeout cleared on unmount or before next run');
    };


  }, [username])

  const handlemulti = () => {
    setusername("")

    setuserst(1)
    navigate("/login")

  }
  const handleCloseuserprofileMenu = (event) => {


    setAnchorEl(null)
  }

  const changetheans = (e, e2) => {
    setanswers((prev) => {
      const updated = [...prev]
      updated[e2] = { ...updated, item: e }
      return updated

    })

  }

  const logout = () => {

    fetch('http://localhost:5000/Logout', {  // Node.js server endpoint

      method: 'POST',
      credentials: 'include', // ✅ Send session cookie,
      headers: {
        'Content-Type': 'application/json',
      },



    })
      .then(async (response) => {
        const sta = response.status


        if (sta == 200) {
          setusername('')
          setuserst(0)
          showAlert("Logged out!", "warning")
          navigate("/login")


        }




      })


      .catch(err => {

        showAlert("Request failed8: " + err.message, "error");

      })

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
      alert("Maximum character limit is 5000 characters.");
    }
  })


  const addmorequiz = () => {
    setanswers((prev) =>

      [...prev, { item: `Answer${answers.length}`, val: 0 }]

    )
  }

  const userMenue = (user) => {
    return (
      <Menu anchorEl={anchorEl}
        open={(userprofileMenu)}
        onClose={handleCloseuserprofileMenu}
        anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
        transformOrigin={{ vertical: 'top', horizontal: 'right' }}
        keepMounted>

        <ListItem eleme onClick={handleCloseuserprofileMenu}>
          <span>Hello {user}</span>
          <span>({userst == 0 ? "Student" : "Teacher"})</span>
        </ListItem>
        <MenuItem component={styledLink} to={'/settings'} onClick={handleCloseuserprofileMenu} >Settings</MenuItem>
        <MenuItem onClick={() => {
          handleCloseuserprofileMenu();
          handlemulti();
          logout()
        }}

        >Log Out</MenuItem>

      </Menu>


    )


  }

  const Sidebar = (
    <Drawer
      variant="persistent"
      anchor="left"
      open={openslidebar}
      sx={{
        width: drawerWidth,
        flexShrink: 0,
        '& .MuiDrawer-paper': {
          width: drawerWidth,
          boxSizing: 'border-box',
          bgcolor: darkMode ? '#1e1e1e' : '#f5f5f5',
          color: darkMode ? '#fff' : '#000',
          padding: '10px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between'
        }
      }}
    >
      <Box>
        <Box>
          <Tooltip title="Close Sidebar" arrow>
            <IconButton onClick={() => setopenslidebar(false)} sx={{ mt: 0, float: 'right' }}>
              <CloseIcon />
            </IconButton>
          </Tooltip>
        </Box>
        <Button
          id="nnnn"
          variant="contained"
          fullWidth
          sx={{
            display: loc.pathname != '/' ? "block" : 'none',
            mb: 2,
            bgcolor: darkMode ? '#2f2f2f' : '#e0e0e0',
            color: darkMode ? '#fff' : '#000',
            textTransform: 'none',
            borderRadius: '8px',
            fontWeight: 'bold'
          }}
          component={styledLink}
          to={'/'}
        >
          + New Quiz

        </Button>



        {
          loc.pathname != "/" ?

            (<Box >

              <Divider sx={{ color: darkMode ? 'white' : 'black' }} />



              {
                userst == 1 ?
                  (<Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                    <Typography> Draft Questions { }</Typography>
                    {
                      userst == 1 && (loc.pathname.split("/")[1] == "create") ?
                        (<Button startIcon={<FaTrash />} sx={{ p: 1, float: 'right', textTransform: 'none', backgroundColor: 'red', color: 'white' }} onClick={(e) => {
                          e.stopPropagation(); // Prevent ListItem activation
                          e.preventDefault();  // Prevent navigation (optional, for safety)

                          delquiz()
                        }}>

                          Delete Quiz
                        </Button>) : (
                          <>
                          </>
                        )
                    }
                    {
                      userst == 1 && (loc.pathname.split("/")[1] == "create") ?
                        (<Grid container spacing={1}>
                          {
                            drq.map((item, ind) => {
                              return (
                                <Grid item>
                                  <Button style={{ backgroundColor: darkMode ? queno == item.qno ? 'white' : 'black' : queno == item.qno ? 'black' : 'white', color: darkMode ? queno == item.qno ? 'black' : 'white' : queno == item.qno ? 'white' : 'black' }} onClick={() => setqueno((item.qno))}>{item.qno}</Button>
                                </Grid>

                              )
                            })
                          }

                        </Grid>) : (<>
                        </>
                        )
                    }

                  </Box>) : (<>
                  </>)
              }


              <Divider sx={{ color: darkMode ? 'white' : 'black' }} />

              <Box  >
                <Box sx={{ display: userst == 1 ? 'none' : 'flex', flexDirection: 'column', gap: 2 }}>

                  <Typography variant='p' style={{ fontWeight: 'bold', marginTop: '2px' }}>
                    Quiz name :  <Typography variant='p' style={{ fontWeight: 'normal' }}  >
                      {quizdata?.quizname}
                    </Typography>
                  </Typography>
                  <Typography style={{ fontWeight: 'bold' }}>


                    Type :  <Typography variant='p' style={{ fontWeight: 'normal', marginTop: '2px' }}  > {quizdata?.navigation == 0 ? 'Sequitial Quiz' : 'Free quiz'}</Typography>

                  </Typography>
                  <Typography style={{ fontWeight: 'bold' }}>
                    Time reaming :  <Typography id="timer" variant='p' style={{ fontWeight: 'normal', marginTop: '20px' }}  > 0:00</Typography>


                  </Typography>
                </Box>
                <Divider sx={{ color: darkMode ? 'white' : 'black' }} />


                <PerfectScrollbar>


                  <Grid container spacing={1} sx={{ mt: 1, lminHeight: '150px', maxHeight: '200px', overflowY: 'scroll' }}>
                    {
                      cmq.map((item, ind) => {
                        return (
                          <Grid item>

                            <Button startIcon={loc.pathname != "/stu/viewprogress" ? userst == 0 ?  quizdata.mix == 1 ?  quecom.includes((shufarr.indexOf(Number(item.qno))+1)) ? <CheckCircleIcon /> : <CancelIcon /> :    quecom.includes((item.qno)) ? <CheckCircleIcon /> : <CancelIcon /> : '' : ''} disabled={(userst == 0 && quizdata ? quizdata.navigation == 0 : false)} style={{ backgroundColor: darkMode ? queno == item.qno ? 'white' : 'black' : queno == item.qno ? 'black' : 'white', color: darkMode ? queno == item.qno ? 'black' : 'white' : queno == item.qno ? 'white' : 'black' }} onClick={() => setqueno(item.qno)}>{item.qno}</Button>
                          </Grid>
                        )
                      })
                    }

                    {


                      (<Grid item>{
                        userst == 1 && (loc.pathname.split("/")[1] == "create") ? (
                          <Button disabled={tot == NaN || quizdata.ispublished} style={{ backgroundColor: darkMode ? 'black' : 'white', color: darkMode ? 'white' : 'black' }} onClick={() => addnewques()}>+ ({tot + 1})</Button>
                        ) : (
                          <>
                          </>
                        )
                      }

                      </Grid>)

                    }


                  </Grid>
                  <Divider sx={{ color: darkMode ? 'white' : 'black' }} />
                  {
                    !(loc.pathname == "/stu/viewprogress" || loc.pathname == "/lec/viewprogress") ?
                      (<Typography>Total points: {totalpoints}</Typography>) : (<>
                      </>)


                  }

                </PerfectScrollbar>
              </Box>
            </Box>) : userst == 1 ?
              (<>
                <Box>
                  {

                    quizes.map((item, ind) => {
                      return (
                        <ListItem key={ind} button component={styledLink} to={`/create/${item.link}`} sx={{
                          borderRadius: '6px',
                          mb: 1,
                          fontSize: '.95rem',
                          fontWeight: 'bold',
                          display: 'flex',         // Make it flex container

                        }}>
                          {item.quizname}

                        </ListItem>

                      )
                    })
                  }



                </Box>


              </>) : (
                <>

                  <Box sx={{ display: 'flex', flexDirection: 'column', p: 1 }}>
                    <Typography style={{ textAlign: 'center', fontSize: 'large', fontWeight: ' bold' }}>Your Takes</Typography>

                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, width: '100%', justifyContent: 'center', alignContent: 'center', mt: 1 }}>
                      {
                        mylectures.map((item, ind) => (
                          <>

                            <Typography component="label" startIcon={<FaUser />} style={{ textAlign: 'center', color: !darkMode ? 'black' : 'white', textTransform: 'none' }}>{item.lectures}</Typography>
                            <Divider sx={{ color: darkMode ? 'white' : 'black' }} />
                            <Grid container spacing={1} sx={{ p: 2, mt: 1, minHeight: '150px', maxHeight: '200px', width: '120%', overflowY: 'scroll' }}>
                              {
                                stuterms.sort((a, b) => b.id - a.id).map((item2, ind2) => (

                                  item2.username == item.lectures ? (
                                    <>

                                      <Grid item>
                                        <Button to={`/stu/viewprogress?term=${item2.term}&quiz=${item2.link}`} component={styledLink} startIcon={<AssistantSharp />} style={{ textAlign: 'center', backgroundColor: !darkMode ? 'black' : 'white', color: darkMode ? 'black' : 'white', textTransform: 'none' }}>{item2.term} | {item2.quizname}</Button >
                                      </Grid>


                                    </>
                                  ) : (
                                    <>

                                    </>
                                  )


                                ))



                              }
                            </Grid>
                          </>


                        ))
                      }



                    </Box>


                  </Box>
                </>
              )

        }


      </Box>





      <ListItem id="gb2" button component={styledLink} style={{ display: 'none' }} to={'/'} sx={{ borderRadius: '6px', mb: 1, fontSize: '.85rem' }}>
        <label id="gb" ref={gb} sx={{ fontSize: '.85rem' }}></label>
      </ListItem>








    </Drawer >
  );



  return (

    <>

      <Box sx={{ overflow: 'hidden', position: "static", transition: "all .4s", flexGrow: 1, marginLeft: openslidebar ? `${drawerWidth}px` : '0px', height: '100%' }}>



        <AppBar position="sticky">





          <Box sx={{ display: 'flex', padding: '10px' }}>
            <IconButton onClick={() => setopenslidebar(true)} style={{ display: openslidebar ? "none" : "block" }} edge="start" color="inherit" aria-label="menu" sx={{ mr: 2 }}>
              <MenuIcon />
            </IconButton>

            <Box sx={{ display: 'flex', alignItems: 'center' }}>
              <img src="http://localhost:5000/uploads/images/bot.png" alt="Logo" style={{ marginRight: '10px', height: '50px', borderRadius: '.7rem' }} />
              <Typography component={styledLink} to={'/'} style={{ fontSize: '24px', fontWeight: 'bold' }}>Question Generator</Typography>
            </Box>
            <Box sx={{ right: '55px', display: 'flex', alignItems: 'center', top: "16px", position: 'absolute' }}>
              {
                !(username == '' || username == null) ? <Avatar sx={{ marginRight: '10px' }} onClick={handleOpenuserprofileMenu} /> : <Button component={styledLink} to={"/login"} startIcon={<Avatar />} style={{ backgroundColor: !darkMode ? 'black' : 'white', color: darkMode ? 'black' : 'white', textTransform: 'none', marginTop: '-7px' }}>Login - {username}</Button>
              }

              <span style={{ fontSize: '18px', fontWeight: 'bold' }}>
                {username}
              </span>
            </Box>
          </Box>



        </AppBar>


        {

        }

        {userMenue(username)}
        {Sidebar}

        <Routes>



          <Route path="/settings" element={<SettingsPage />} />

          <Route path="/register" element={<Register />} />
          <Route path="/lec/viewprogress" element={<ViewProLec />} />
          <Route path="/login" element={<Login />} />
          
           <Route path="/sample" element={<ImageUpload />} />
          <Route path="/create/:QId" element={<QApp />} />
          <Route path="/" element={

            <Box sx={{ overflowX: 'hidden' }}>


              <PerfectScrollbar style={{ maxHeight: '740px' }}>

                <Box sx={{ p: 1 }}>
                  <Typography variant="h5" component='h5' style={{ fontWeight: 'bolder', textAlign: 'center' }}>
                    Welcome to quiztion generating App
                  </Typography>

                  <Box
                    sx={{
                      display: 'block',

                      borderRadius: 2,

                      textAlign: 'center',
                      width: '100%',
                      margin: 'auto',
                      mt: 14,
                    }}
                  >
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={page}
                        initial={{ opacity: 0, y: 50 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, x: -50 }}
                        transition={{ duration: 0.5 }}
                      >
                        <motion.img
                          animate={{ scale: 1.03 }}
                          src={summariespic[page]?.pic ?? ''}
                          alt="banner"
                          style={{ width: '250px', borderRadius: '12px', height: '200px' }}
                          whileHover={{ scale: 1.03 }}
                          transition={{ type: 'spring', stiffness: 300 }}
                        />

                        <Typography variant="h4" sx={{ fontWeight: 'bold' }} mt={2} mb={2} component={motion.p} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}>
                          {summariespic[page]?.title ?? ''}
                        </Typography>

                        <Typography variant="h6" mt={2} mb={2} component={motion.p} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}>
                          {summariespic[page]?.des ?? ''}
                        </Typography>
                      </motion.div>
                    </AnimatePresence>

                    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 2, mt: 2 }}>
                      <IconButton onClick={handlePrev} disabled={page === 0}>
                        <ArrowBack />
                      </IconButton>

                      <Typography variant="body1">{`<${page + 1}/${summariespic.length}>`}</Typography>

                      <IconButton onClick={handleNext} disabled={page === summariespic.length - 1}>
                        <ArrowForward />
                      </IconButton>
                    </Box>



                    {
                      userst == 1 ? (
                        <>
                          <Box sx={{ display: 'flex', flexDirection: 'row', gap: 2, width: '100%', justifyContent: 'center', alignContent: 'center', mt: 1 }}>
                            <Button onClick={() => handledg()} style={{ backgroundColor: !darkMode ? 'black' : 'white', color: darkMode ? 'black' : 'white', textTransform: 'none' }}>Create By Your self</Button>
                            <Button onClick={() => handledg3()} role={undefined} variant="contained" tabIndex={-1} style={{ backgroundColor: !darkMode ? 'black' : 'white', color: darkMode ? 'black' : 'white', textTransform: 'none' }} startIcon={<Code />}>Upload JSON format



                            </Button>
                            <Button component="label" startIcon={<Brain />} onClick={() => handledg2()} style={{ backgroundColor: !darkMode ? 'black' : 'white', color: darkMode ? 'black' : 'white', textTransform: 'none' }}>Generate using AI</Button>





                          </Box>
                          <Divider sx={{ mt: 2 }} />
                          <Typography>Students</Typography>
                          <Button component={styledLink} to={'/students'} startIcon={<SchoolIcon />} style={{ backgroundColor: !darkMode ? 'black' : 'white', color: darkMode ? 'black' : 'white', textTransform: 'none' }}>Students</Button>
                        </>
                      ) : (
                        <>
                          <Typography>Your lectures</Typography>
                          <Box sx={{ display: 'flex', flexDirection: 'row', gap: 2, width: '100%', justifyContent: 'center', alignContent: 'center', mt: 1 }}>
                            {
                              mylectures.map((item, ind) => (
                                <Button component="label" startIcon={<FaUser />} onClick={() => handledgstudent(ind)} style={{ backgroundColor: !darkMode ? 'black' : 'white', color: darkMode ? 'black' : 'white', textTransform: 'none' }}>{item.lectures}</Button>

                              ))
                            }



                          </Box>


                        </>
                      )
                    }




                  </Box>


                </Box>

              </PerfectScrollbar>

            </Box>




          } />

          <Route path="/view/:QId" element={<ViewQApp />} />
          <Route path="/deschat" element={<DesChat />} />
          <Route path="/students" element={<Students />} />
          <Route path="/lec/view/:QId" element={<ViewQAppforLec />} />
          <Route path="/stu/viewprogress" element={<ViewProStu />} />

        </Routes>
      </Box>
     
      <Dialog maxWidth="sm" fullWidth open={isquizbymyself} onClose={() => setisquizbymyself(false)}>
        <DialogActions>
          <IconButton onClick={() => setisquizbymyself(false)}>
            <CloseIcon />
          </IconButton>

        </DialogActions>
        <Divider />
        <DialogTitle>{sta == "AI" ? "Let AI create Quiz" : sta == "JSON" ? "Upload the JOSN file" : "Create Quiz by your self"} </DialogTitle>

        <DialogContent sx={{ overflowX: 'hidden' }}>



          <Typography>Enter the Quiz name</Typography>
          <TextField value={quizname} onChange={(e) => setquizname(e.target.value)} ></TextField>
          {
            sta == "AI" ?
              (<>



                <AnimatePresence mode="wait">

                  <motion.div initial={{ opacity: 0, y: 50, scale: 1.15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: -50, scale: 1 }}
                    transition={{ duration: 0.5 }} style={{ display: "flex", flexDirection: 'column', mt: 2, width: '100%', alignContent: 'center', alignItems: 'center', justifyContent: 'center' }}>


                    <Box sx={{ display: "flex", flexDirection: 'column', mt: 2, width: '80%', alignContent: 'center', alignItems: 'center', justifyContent: 'center' }} >
                      <Typography style={{ textAlign: 'center', marginTop: "2%" }}>Hi '👋' I am here to help you please upload pdf and ask your question</Typography>
                      <Box sx={{ display: 'flex', flexDirection: 'column', mt: 1, position: 'relative', width: '100%' }}>
                        <TextField onChange={(e) => setAIprompt(e.target.value)} value={AIprompt} sx={{ width: '100%', position: 'relative' }} />
                        {
                          aicreating ? (
                            <Box>
                              <LinearProgress />
                              <Typography style={{ marginTop: "10px" }}>   I being created the quiz...</Typography>
                            </Box>

                          ) : (
                            <>
                            </>

                          )
                        }

                        <Typography>Pdf  You can add your content which i need to create quzes on:   </Typography><TextField multiline onChange={(e) => setText(e.target.value)} value={text}></TextField>




                        <Box sx={{ display: 'flex', flexDirection: 'row', mb: 3, mt: 1, gap: 2 }}>
                          <Button disabled={aicreating} onClick={() => sendtoAI()} sx={{ textTransform: 'none' }} variant="contained" startIcon={<ArrowUpwardIcon />} >Send</Button>

                          <Button component="label" role={undefined} variant="contained" tabIndex={-1} style={{ textTransform: 'none' }} startIcon={<AddIcon />}>Upload PDF

                            <VHI type="file" onChange={(e) => uploadpdf(e)} />


                          </Button>
                        </Box>

                      </Box>

                    </Box>

                  </motion.div>
                </AnimatePresence>
              </>) : sta == "JSON" ? (
                <>
                  <AnimatePresence mode="wait">

                    <motion.div initial={{ opacity: 0, y: 50, scale: 1.15 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, x: -50, scale: 1 }}
                      transition={{ duration: 0.5 }} style={{ display: "flex", flexDirection: 'column', mt: 2, width: '100%', alignContent: 'center', alignItems: 'center', justifyContent: 'center' }}>


                      <Box sx={{ display: "flex", flexDirection: 'column', mt: 2, width: '80%', alignContent: 'center', alignItems: 'center', justifyContent: 'center' }} >
                        <Typography style={{ textAlign: 'center', marginTop: "2%" }}>Upload JSON type file here</Typography>
                        <Box sx={{ display: 'flex', flexDirection: 'column', mt: 1, position: 'relative', width: '100%' }}>
                          <Button component="label" role={undefined} variant="contained" tabIndex={-1} style={{ backgroundColor: !darkMode ? 'black' : 'white', color: darkMode ? 'black' : 'white', textTransform: 'none' }} startIcon={<Code />}>Upload JSON format

                            <VHI type="file" onChange={(e) => uploadJSONFile(e)} />


                          </Button>
                          <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100%' }}>
                            <Stack direction="row" spacing={2} alignItems="center" sx={{ p: 2 }}>
                              {
                                jsonfilesta != 0 ?
                                  (<CircularProgress size={24} />) : (<></>)
                              }





                              {
                                jsonfilesta == 1 ? (<>

                                  <motion.div initial={{ opacity: 0, y: 50, scale: 1.15 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, x: -50, scale: 1 }}
                                    transition={{ duration: 0.5 }}>
                                    <Typography variant="body1">Reading file...</Typography>
                                  </motion.div></>

                                ) : jsonfilesta == 1 ? (
                                  <>
                                    <motion.div initial={{ opacity: 0, y: 50, scale: 1.15 }}
                                      animate={{ opacity: 1, y: 0 }}
                                      exit={{ opacity: 0, x: -50, scale: 1 }}
                                      transition={{ duration: 0.5 }}>
                                      <Typography variant="body1">Creating quiz ...</Typography>
                                    </motion.div>

                                  </>
                                ) : (<>
                                </>)
                              }

                            </Stack>
                          </Box>
                        </Box>

                      </Box>

                    </motion.div>
                  </AnimatePresence>
                </>

              ) :
                (<></>)
          }
          <Typography sx={{ mt: 2, fontWeight: 'bolder' }}>Enter the quiz mix</Typography>

          <Stack spacing={2} sx={{ alignItems: 'flex-start' }}>
            <Select

              sx={{ minWidth: 200, color: darkMode ? 'white' : 'black' }}

              required
              value={selectedtypes}
              onChange={(e) => typesselectedfun(e.target.value)}

            > {
                types.map((event, index) => {
                  return (
                    <MenuItem key={index} value={index} sx={{ display: 'flex', flexDirection: 'row', gap: 1 }}>{event.item}</MenuItem>
                  );
                })
              }

            </Select>
          </Stack>


          <Typography sx={{ mt: 2, fontWeight: 'bolder' }}>Enter the navigating options</Typography>

          <Stack spacing={2} sx={{ alignItems: 'flex-start' }}>
            <Select

              sx={{ minWidth: 200, color: darkMode ? 'white' : 'black' }}

              required
              value={selectedtypes2}
              onChange={(e) => typesselectedfun2(e.target.value)}

            > {
                types2.map((event, index) => {
                  return (
                    <MenuItem key={index} value={index} sx={{ display: 'flex', flexDirection: 'row', gap: 1 }}>{event.item}</MenuItem>
                  );
                })
              }

            </Select>
          </Stack>

          <Typography sx={{ mt: 2, fontWeight: 'bolder' }}>Enter the quiz acess type</Typography>
          <RadioGroup name="access" value={accesstype} onChange={(e) => setaccesstype(e.target.value)}>
            <FormControlLabel sx={{ mt: 1, width: '100%' }}

              control={<Radio />}


              value={0}
              label={<Typography sx={{ width: '100%' }} >Free to access</Typography>}

            />


            <FormControlLabel sx={{ mt: 1, width: '100%' }}

              control={<Radio />}


              value={1}
              label={<Typography sx={{ width: '100%' }}>Link need to access</Typography>}

            />
          </RadioGroup>

          <Box sx={{ mt: 2, display: accesstype == 1 ? 'flex' : 'none', flexDirection: 'column' }}>
            <Typography sx={{ fontWeight: 'bolder' }}>Enter the access link</Typography>
            <TextField
              label="Enter link that need to access"
              variant="outlined"
              fullWidth

              value={accesslink}

              onChange={(e) => setaccesslink(e.target.value)}

              multiline
              rows={2}
              sx={{ marginBottom: '20px', mt: 2, bt: 2 }}
            />


          </Box>
          <Typography sx={{ fontWeight: 'bolder' }}>Is this quiz timed</Typography>
          <RadioGroup name="access" value={timed} onChange={(e) => settimed(e.target.value)}>
            <FormControlLabel sx={{ mt: 1, width: '100%' }}

              control={<Radio />}


              value={0}
              label={<Typography sx={{ width: '100%' }} >No</Typography>}

            />


            <FormControlLabel sx={{ mt: 1, width: '100%' }}

              control={<Radio />}


              value={1}
              label={<Typography sx={{ width: '100%' }}>Yes</Typography>}

            />
          </RadioGroup>



          <Box sx={{ mt: 2, display: timed == 1 ? 'flex' : 'none', flexDirection: 'column' }}>
            <Typography sx={{ fontWeight: 'bolder' }}>Enter time in minuts</Typography>
            <TextField
              label="Enter a duration in minutes "
              variant="outlined"
              fullWidth
              value={timinmin}
              onChange={(e) => settiminmin(e.target.value)}
              type="number"
              inputProps={{ min: 1 }}
              sx={{ marginBottom: '20px', mt: 2 }}
            />
            <Typography>Duration : {timinmin} min</Typography>

          </Box>

          <Typography sx={{ fontWeight: 'bolder' }}>Attemps</Typography>
          <RadioGroup name="access" value={timed2} onChange={(e) => settimed2(e.target.value)}>
            <FormControlLabel sx={{ mt: 1, width: '100%' }}

              control={<Radio />}


              value={0}
              label={<Typography sx={{ width: '100%' }} >Unlimited</Typography>}

            />


            <FormControlLabel sx={{ mt: 1, width: '100%' }}

              control={<Radio />}


              value={1}
              label={<Typography sx={{ width: '100%' }}>limited</Typography>}

            />
          </RadioGroup>
          {
            timed2 == 1 ? (
              <TextField
                label="Enter no of attemps"
                variant="outlined"
                fullWidth
                value={attemts}
                onChange={(e) => setattemts(e.target.value)}
                type="number"
                inputProps={{ min: 1 }}
                sx={{ marginBottom: '20px', mt: 2 }}
              />


            ) :
              (<>
              </>
              )
          }



        </DialogContent>

        <DialogActions>
          <Button onClick={() => create()}>Create</Button>
        </DialogActions>

      </Dialog>

      <Dialog maxWidth="sm" fullWidth open={openChat2} onClose={() => setopenChat2(false)}>
        <DialogActions>
          <IconButton onClick={() => setopenChat2(false)}>
            <CloseIcon />
          </IconButton>

        </DialogActions>
        <Divider />
        <DialogTitle>Select the Quiz from the {selectedLecture} (Latest Order)</DialogTitle>
        <Divider />
        <Box sx={{ p: 1 }}>
          {
            lectureQuizes.sort((a, b) => b.id - a.id).map((item, ind) => (
              <Button component={styledLink} to={`/view/${item.link}`} startIcon={<FaQuestionCircle />} onClick={() => setopenChat2(false)} style={{ backgroundColor: !darkMode ? 'black' : 'white', color: darkMode ? 'black' : 'white', textTransform: 'none', width: 'max-content', marginLeft: '1%' }}>{item.quizname}</Button>

            ))
          }
        </Box>


      </Dialog>

      <Snackbar open={Openalert} autoHideDuration={6000} onClose={() => setOpenalert(false)}>
        <Alert onClose={() => setOpenalert(true)} severity={AlertSeverity} sx={{ width: '100%' }}>
          {AlertMessage}
        </Alert>

      </Snackbar>
    </>



  );
}


function Appfinal() {
  return (

    <Router>
      <UsernameSlection>
        <QtotSelection>
          <GlinkSelection>
            <Dqquestions>
              <Cqquestions>
                <Ulprovder>
                  <QuestionSelection>
                    <DarkmodeProvider>
                      <TitleProvider>
                        <UserstSlection>

                          <SelectedLectureing>
                            <SeesionContextsele>
                              <SeesionContextshufflesele>


                                <App />
                              </SeesionContextshufflesele>
                            </SeesionContextsele>


                          </SelectedLectureing>

                        </UserstSlection>
                      </TitleProvider>
                    </ DarkmodeProvider>
                  </QuestionSelection>
                </Ulprovder>
              </Cqquestions>
            </Dqquestions>
          </GlinkSelection>
        </QtotSelection>
      </UsernameSlection>
    </Router>


  );

}


export default Appfinal;
