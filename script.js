let kish = "Not Marked";
let renz = "Not Marked";
let janna = "Not Marked";
let yaz = "Not Marked";
let kurt = "Not Marked";

document.getElementById("Kish").innerHTML =
    "Kish: " + kish;
document.getElementById("Renz").innerHTML =
    "Renz: " + renz;
    document.getElementById("Janna").innerHTML =
    "Janna: " + janna;
document.getElementById("Yaz").innerHTML =
    "Yaz: " + yaz;
document.getElementById("Kurt").innerHTML =
    "Kurt: " + kurt;

function addAttendance(name, attendance) {
    
if (name == "Kish") {
    kish = attendance;
    document.getElementById("Kish").innerHTML =
    "Kish: " + kish;
}
else if (name == "Renz") {
    renz = attendance;
    document.getElementById("Renz").innerHTML =
    "Renz: " + renz;
}
else if (name == "Janna") {
    janna = attendance;
    document.getElementById("Janna").innerHTML =
    "Janna: " + janna;
}
else if (name == "Yaz") {
    yaz = attendance;
    document.getElementById("Yaz").innerHTML =
    "Yaz: " + yaz;
}

else {
    kurt = attendance;
    document.getElementById("Kurt").innerHTML =
    "Kurt: " + kurt;
}
    
    updateAttendance();
}

function updateAttendance() {
let present = 0;
let absent = 0;

if (kish == "Present") {
    present++;
}
else if (kish == "Absent") {
    absent++;
}

 if (renz == "Present") {
    present++;
}
else if (renz == "Absent") {
    absent++;
}

 if (janna == "Present") {
    present++;
}
else if (janna == "Absent") {
    absent++;
}

 if (yaz =="Present") {
    present++;
}
else if (yaz == "Absent") {
    absent++;
}

 if (kurt == "Present") {
    present++;
}
else if (kurt == "Absent") {
    absent++;
}
    
document.getElementById("PC").innerHTML =
    "Present: " + present;

document.getElementById("AC").innerHTML =
    "Absent: " + absent;    
    
rate = (present / 5) * 100;
    
    document.getElementById("rate").innerHTML =
    "Attendance rate: " + rate + "%";

    if (rate >= 80) {
document.getElementById("remarks").innerHTML =
    "Remarks: " + "Good attendance";
    }
 else if (rate == 0) {
     document.getElementById("remarks").innerHTML =
    "Remarks: " + "No attendance";
}
    

 else if (rate <= 40){
    document.getElementById("remarks").innerHTML =
    "Remarks: " + "Low attendance";
}
else {
     document.getElementById("remarks").innerHTML =
    "Remarks: " + "Fair attendance";
}
};

function resetTrack() {
kish = "Not Marked";
renz = "Not Marked";
janna = "Not Marked";
yaz = "Not Marked";
kurt = "Not Marked";
present = 0;
absent = 0;
rate = 0;

document.getElementById("Kish").innerHTML =
    "Kish: " + kish;
document.getElementById("Renz").innerHTML =
    "Renz: " + renz;
    document.getElementById("Janna").innerHTML =
    "Janna: " + janna;
document.getElementById("Yaz").innerHTML =
    "Yaz: " + yaz;
document.getElementById("Kurt").innerHTML =
    "Kurt: " + kurt;

document.getElementById("PC").innerHTML =
    "Present: " + present;
document.getElementById("AC").innerHTML =
    "Absent: " + absent;    
document.getElementById("rate").innerHTML =
    "Attendance rate: " + rate + "%";
    document.getElementById("remarks").innerHTML =
    "Remarks: " + "No attendance";
}
