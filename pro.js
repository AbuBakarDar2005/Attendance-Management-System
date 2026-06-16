let students = JSON.parse(localStorage.getItem("students")) || [];
let attendance = {};

function render() {
  let body = document.getElementById("body");
  body.innerHTML = "";

  students.forEach((s, i) => {
    body.innerHTML += `
      <tr>
        <td>${s}</td>
        <td><input type="radio" name="s${i}" value="Present" onchange="count()"></td>
        <td><input type="radio" name="s${i}" value="Absent" onchange="count()"></td>
        <td><input type="radio" name="s${i}" value="Leave" onchange="count()"></td>
      </tr>
    `;
  });
}

function addStudent() {
  let name = document.getElementById("studentName").value;
  if(name) {
    students.push(name);
    localStorage.setItem("students", JSON.stringify(students));
    render();
  }
}

function count() {
  let p=0,a=0,l=0;

  students.forEach((s,i)=>{
    let val = document.querySelector(`input[name="s${i}"]:checked`);
    if(val){
      if(val.value==="Present") p++;
      else if(val.value==="Absent") a++;
      else l++;
    }
  });

  document.getElementById("presentCount").innerText=p;
  document.getElementById("absentCount").innerText=a;
  document.getElementById("leaveCount").innerText=l;
}

function saveAttendance(){
  let date=document.getElementById("date").value;

  students.forEach((s,i)=>{
    let val=document.querySelector(`input[name="s${i}"]:checked`);
    attendance[s]= val?val.value:"Not Marked";
  });

  localStorage.setItem("attendance_"+date, JSON.stringify(attendance));
  alert("Saved!");
}

// PDF
function downloadPDF(){
  let element=document.getElementById("sheet");
  html2pdf().from(element).save("attendance.pdf");
}

// CSV
function downloadCSV(){
  let csv="Name,Status\n";

  students.forEach((s,i)=>{
    let val=document.querySelector(`input[name="s${i}"]:checked`);
    csv+=`${s},${val?val.value:"Not Marked"}\n`;
  });

  let blob=new Blob([csv],{type:"text/csv"});
  let a=document.createElement("a");
  a.href=URL.createObjectURL(blob);
  a.download="attendance.csv";
  a.click();
}

render();