
//Activity 1: changing text
const title = document.getElementById("title");
const button1 = document.getElementById("button1");


button1.addEventListener("click",function changeText(){
    title.innerHTML="Hello Nkosinathi!";
    title.style.fontSize = "30px";
});

//Activity 2:Changing background colour
const button2 = document.getElementById("button2");
button2.addEventListener("click",function changeBg(){
    document.body.style.backgroundColor="dodgerblue";
});

//Activity 3: Toggle show/hide text
const text = document.getElementById("info");
const button3 = document.getElementById("button3");
button3.addEventListener("click", function Toggle(){
    //if the text is not hidden hide it
    if (text.style.display !="none"){
        text.style.display ="none";
    }
    else{//other wise it must be displayed
        text.style.display="block";
    }
});
//Activity 4:changing colours
const headings = document.getElementsByClassName("heading");
const button4 = document.getElementById("button4");
button4.addEventListener("click", function changeColor(){
    headings[0].style.color= "blue";
    headings[1].style.color= "red";
});
//Activity 5: Simple counter
const increase = document.getElementById("inc");
const decrease = document.getElementById("dec");
const counter  = document.getElementById("count");
let count = Number(counter.textContent);
increase.addEventListener("click", function increment(){
    count = count + 1;
    counter.textContent = count;
});
decrease.addEventListener("click", function decrement(){
    count = count - 1;
    counter.textContent = count;
});
//Challenging activity: Mini quiz
const city = document.getElementsByClassName("answer");
let score = document.getElementById("score");
let result = document.getElementById("result");
city[0].addEventListener("click", ()=>{
    result.textContent="correct!";
    result.style.color="green";
    score.textContent ="1";
});
city[1].addEventListener("click", ()=>{
    result.textContent="incorrect!";
    result.style.color="red";
    score.textContent="-1";
});
city[2].addEventListener("click", ()=>{
    result.textContent="incorrect!";
    result.style.color="red";
    score.textContent="-1";
});
