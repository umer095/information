const output = document.getElementById("output");
const btn = document.getElementById("btn");
function getTime() {
  fetch("http://worldtimeapi.org/api/timezone/Asia/Kolkata")
    .then(res => res.json())
    .then(data => {
      output.textContent = "Time: " + data.datetime;
      console.log("Time fetched:", data.datetime);
    })
    .catch(err => {
      output.textContent = "Error fetching time";
      console.error(err);
    });
}
getTime();
setInterval(getTime, 5000);
btn.addEventListener("click", getTime);
