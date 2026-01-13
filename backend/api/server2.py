import requests
from flask import Flask, jsonify ,request
from flask_cors import CORS


app = Flask(__name__)

CORS(app, resources={r"/*": {"origins": "*"}})
@app.route("/checkdirans" , methods = ['POST'])
def mainl():
 data  = request.get_json()

 studentAnswer = data.get("studentAns" , '')
 correctAnswer = data.get('correctAns' ,'')
 Question = data.get('question' ,'')
 points = data.get('points' , 0)




 def checkans():
    prompt = f"""You need check the direct answer  and you need to give the marks.I will provide the question,  studentanswer and correctanswer and full marks for this question for that as follwing.

   
    question = {Question}
    studentanswer = {studentAnswer}

    correctanswer = {correctAnswer}
    points = {points}


    And now you need to give the marks  for taht question with comment as following JSON foramt
{{
    "marks": "<marks that you gave out of points>",
    "comment": "<Ant comments asumption that ypu made to give this mark>"
  
}}
    """  
    

    
    response = requests.post(
        'http://localhost:11434/api/generate',
        json= {
            "model" : "mistral:latest",
            "prompt" : prompt , 
            "stream" : False


        }
    )

    result = response.json()['response']
    return result

 return checkans()



@app.route("/generatequestion" , methods = ['POST'])
def mainl2():
 data  = request.get_json()

 userprompt = data.get("userprompt" , '')
 pdffile =data.get('pdfprompt')





 def generatequestion():

  prompt = f"""
You are an intelligent quiz generator.

Instructions:
- If the user prompt suggests using an uploaded file, use the `pdffile` content to generate quiz questions.
- Otherwise, generate quiz questions directly from `userprompt`.
- If `userprompt` lacks a title or topic, you may create a suitable one.
- Always return **only** a JSON object in the following structure.

If valid questions can be generated (based on userprompt = "{userprompt}", pdffile = "{pdffile}"), return:

{{
  "comment": "Any brief explanation or clarification if needed (optional)",
  "questions": [
    {{
      "question": "Which is the largest continent by area?",
      "answers": ["Africa", "Asia", "North America", "Europe"],
      "pic_ans": "[]",
      "type": "0",
      "qno": "1",
      "completed": "yes",
      "correctAns": "[1]",
      "points": 10
    }},

    {{
      "question": "Which countries share a border with Germany?",
      "answers": ["France", "Poland", "Sweden", "Austria"],
      "pic_ans": "[]",
      "type": "1",
      "qno": "2",
      "completed": "yes",
      "correctAns": "[0,1,3]",
      "points": 10
    }},

    {{
      "question": "What is the capital of Canada?",
      "answers": ["Toronto", "Vancouver", "Ottawa", "Montreal"],
      "pic_ans": "[]",
      "type": "2",
      "qno": "3",
      "completed": "yes",
      "correctAns": "[2]",
      "points": 8
    }},

    {{
      "question": "Name the river that flows through Baghdad.",
      "answers": "Tigris",
      "pic_ans": "[]",
      "type": "3",
      "qno": "4",
      "completed": "yes",
      "correctAns": "Tigris",
      "points": 8
    }}

  ]
}}

If the topic is ambiguous or the number of questions cannot be determined, return:
{{ "questions": "ambiguous" }}

Formatting Rules:
-Ensure valid json you output
- "question": The question text.
- "type": 0 = radio, 1 = checkbox, 2 = dropdown, 3 = direct (short answer).
- "answers": For types 0/1/2, must be a list of options (strings). For type 3, use a single string.
- "correctAns": means give the index  of answers ["a","b" "c"]  corect answers is/are a,b then   correctAns should be "[0,1]"  simply it means the indexes of the correct answers only if type 0/1/2 , or a string answer for type 3.
- "pic_ans": Always keep empty as "[]".
- "qno": Sequential number starting at 1.
- "points": Integer per question; total should roughly sum to 100.
- "completed": Always "yes".
- "so common struture  (every json object should have follwing keys)" :  {{
      "question": <question>,
      "answers":<answers>,
      "pic_ans": "[]",
      "type": <type>,
      "qno": "<qno>,
      "completed": "yes",
      "correctAns": <correct answer>,
      "points": <points> 
    }}

"""


    
  response = requests.post(
        'http://localhost:11434/api/generate',
        json= {
            "model" : "mistral:latest",
            "prompt" : prompt , 
            "stream" : False


        }
    )
    

  result = response.json()['response']
  return result

 return   generatequestion()





    








  

if __name__ == "__main__":
   app.run(debug=True , host="0.0.0.0" , port=5050)








 



