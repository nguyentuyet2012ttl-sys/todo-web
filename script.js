function addTask(){

let input=document.getElementById("taskInput")
let date=document.getElementById("dateInput")
let list=document.getElementById("taskList")

if(input.value==="") return

let li=document.createElement("li")

li.innerHTML=`

<div class="task-left">

<input type="checkbox" onchange="updateStats()">

<span>${input.value} (${date.value})</span>

</div>

<button onclick="this.parentElement.remove();updateStats()">🗑</button>

`

list.appendChild(li)

input.value=""
date.value=""

updateStats()

}

function updateStats(){

let tasks=document.querySelectorAll("#taskList li")

let total=tasks.length

let done=document.querySelectorAll("#taskList input:checked").length

let percent=total===0?0:Math.round(done/total*100)

document.getElementById("total").innerText="Tổng công việc: "+total
document.getElementById("done").innerText="Đã hoàn thành: "+done
document.getElementById("percent").innerText="Tiến độ: "+percent+"%"

document.getElementById("progress").style.width=percent+"%"

}