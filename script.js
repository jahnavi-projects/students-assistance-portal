function getAnswer(){

let q = document.getElementById("question").value.toLowerCase();
let answer = "";

if(q.includes("fees")){
answer = "Pay fees at Accounts Office, Admin Block Room 102.";
}

else if(q.includes("timetable")){
answer = "Check the timetable on the college website or notice board.";
}

else if(q.includes("exam")){
answer = "Exam schedule will be announced by the examination branch.";
}

else if(q.includes("hostel")){
answer = "Hostel office is located near the main gate.";
}

else if(q.includes("library")){
answer = "Library is open from 9 AM to 6 PM.";
}

else{
answer = "Sorry, information not available. Please contact admin office.";
}

document.getElementById("AnswerBox").innerText = answer;

}