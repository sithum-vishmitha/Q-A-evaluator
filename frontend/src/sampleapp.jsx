import { useState } from "react";
import {  Dialog,
  DialogContent,
  
DialogTitle,
Box,
  DialogDescription, Button  ,MenuIcon} from '@mui/material';


export default function ImageUpload() {
    const [file, setFile] = useState(null);
    const [datad, setdatad] = useState([])
    const [files, setfiles] = useState('')
    const [info, setinfo] = useState([])

      const [open, setOpen] = useState(false)

    // Close when pressing ESC
    




        const handleUpload = async () => {
            if (!file) return alert("Pick an image first!");

            const formData = new FormData();
            formData.append("image", file);
            const file_url = URL.createObjectURL(file)
            setfiles(file_url)
            alert(file_url)


            const res = await fetch("http://127.0.0.1:5000/upload", {
                method: "POST",
                body: formData,
            });

            const data = await res.json();
            let r = []
            data.forEach(element => {
                r.push(element.id)
            });

            setdatad(r)
            setinfo(data)

            setOpen(true)



        };

    return (
        <>
         <input
                type="file"
                accept="image/*"
                onChange={(e) => setFile(e.target.files[0])}
            />
            <button onClick={handleUpload}>Upload</button>
            <label>{JSON.stringify(info)}</label>

            <Box sx={{

                // This wrapper is the parent container for positioning
                position: 'relative',
                display: 'inline-block', // To shrink the div to the content size

            }}>
    
         


        <Box>

                {
                    datad.map((val, ind) => {
                        return (
                            <Box
                                key={ind} // Added unique key
                                sx={{
                                    // Removed positioning if you want a flow/list
                                    // The rest of your original styles:
                                    color: 'white',
                                    top: (info[ind].top_left[1] / info[ind].height) * 100 + "%",

                                    left: (info[ind].top_left[0] / info[ind].width) * 100 + "%",

                                    width: ((info[ind].bottom_right[0] -
                                        info[ind].top_left[0]) / info[ind].width) * 100 + "%",

                                    height: ((info[ind].bottom_right[1] -
                                        info[ind].top_left[1]) / info[ind].height) * 100 + "%",

                                    border: "#00000085  2px solid",
                                    position: 'absolute',
                                    fontSize : 'small',
                                    backgroundColor: '#00000085',

                                    fontWeight: 'bold',
                                }}
                            >

                                {info[ind].text}
                            </Box>
                        )
                    })
                }

           
                <img style={{ width: '100%', height: '100%' }} src={files} alt="Description of the file content" />
            </Box>

      

        </Box>

            </>

    );
}