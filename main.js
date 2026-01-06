// ===== HEADER =====
const header = document.createElement("header");
header.style.background = "blue";
header.style.color = "white";
header.style.padding = "15px";
header.style.position = "relative";
header.style.fontSize = "22px";
header.style.textAlign = "center";
header.textContent = "My JavaScript Website";
document.body.appendChild(header);

// ===== HAMBURGER =====
const menuBtn = document.createElement("div");
menuBtn.textContent = "☰";
menuBtn.style.position = "absolute";
menuBtn.style.left = "15px";
menuBtn.style.top = "15px";
menuBtn.style.fontSize = "26px";
menuBtn.style.cursor = "pointer";
menuBtn.style.color = "white";
header.appendChild(menuBtn);


// ===== DESKTOP NAV =====
const desktopNav = document.createElement("nav");
desktopNav.style.display = "flex";
desktopNav.style.justifyContent = "center";
desktopNav.style.gap = "30px";
desktopNav.style.margin = "15px 0";
desktopNav.style.fontWeight = "bold";
document.body.appendChild(desktopNav);

// ===== SIDE NAV (BLACK & WIDE) =====
const sideNav = document.createElement("div");
sideNav.style.position = "fixed";
sideNav.style.top = "0";
sideNav.style.left = "-220px";
sideNav.style.width = "220px";
sideNav.style.height = "100vh";
sideNav.style.background = "black";
sideNav.style.boxShadow = "2px 0 8px rgba(0,0,0,0.5)";
sideNav.style.display = "flex";
sideNav.style.flexDirection = "column";
sideNav.style.paddingTop = "70px";
sideNav.style.transition = "0.3s";
sideNav.style.zIndex = "1000";
document.body.appendChild(sideNav);

// ===== MAIN =====
const main = document.createElement("main");
main.style.padding = "20px";
document.body.appendChild(main);



// ===== PAGES =====
function showHome() {
  main.innerHTML = `
    <h2 style="text-align:center">Welcome to My JavaScript Portal</h2>

    <div style="
      max-width:600px;
      margin:20px auto;
      padding:30px;
      border:2px solid blue;
      border-radius:12px;
      background:#f0f8ff;
      font-family:Arial, sans-serif;
      line-height: 1.6;
    ">
      <p style="text-align:center; font-size:18px; margin-bottom:20px;">
        Kusoo dhawaada <b>JavaScript Portal</b>.website-kan waxa uku talo kale in uu ka hadlo 3 qeyb oo kala ah shaqoyinkeygi iku danbeye,xog ii gaar ah anka iyo inu ila soo xiriiri karo
      </p>

      <ul style="list-style:none; padding:0;">
        <li style="margin-bottom:15px;">
          <span style="color:blue; font-weight:bold; font-size:18px;"> SERVICES:</span>
          <br>
          <span style="color:#555;">qeybtani waxa uku talo kale oo aan soo geliye laba qeybood oo kala ah chapters(chap 7,8,iyo 9)iyo assignments ooo ah codad aad hore u qaade</span>
        </li>

        <li style="margin-bottom:15px;">
          <span style="color:#008b8b; font-weight:bold; font-size:18px;"> ABOUT ME:</span>
          <br>
          <span style="color:#555;">qeybtani waxa ka hele xogteyda qaaska ah,xirfadahayga iyo taariikhdeyda waxbarasho</span>
        </li>

        <li style="margin-bottom:15px;">
          <span style="color:#d2691e; font-weight:bold; font-size:18px;"> CONTACT US:</span>
          <br>
          <span style="color:#555;">Haddii aad qabto su'aal, talo, ama tusaale, waxaad isticmaali kartaa foomka xiriirka si aad fariin toos ah noogu soo dirto.</span>
        </li>
      </ul>
    </div>
  `;
}



window.student = {};


function showService() {
  main.innerHTML = `
    <h2 style="text-align:center">Our Services</h2>
    <p style="text-align:center">
      Choose a section below
    </p>

    <div style="
      display:flex;
      gap:30px;
      justify-content:center;
      margin-top:30px;
      flex-wrap:wrap;
    ">

      <!-- ===== CHAPTERS BOX ===== -->
      <div class="serviceBox" style="
        border:2px solid blue;
        padding:25px;
        width:200px;
        background:#f9f9f9;
        border-radius:12px;
        text-align:center;
        font-family:Arial;
        cursor: pointer;
      ">
        <h3 style="color:blue">  Chapters</h3>
        <p style="font-size:14px;color:gray">Click to view chapters</p>
      </div>

      <!-- ===== ASSIGNMENT BOX ===== -->
      <div class="serviceBox" style="
        border:2px solid green;
        padding:25px;
        width:200px;
        background:#f9f9f9;
        border-radius:12px;
        text-align:center;
        font-family:Arial;
        cursor: pointer;
      ">
        <h3 style="color:green">  Assignments</h3>
      </div>

    </div>

    <div id="chapterContent" style="margin-top:30px"></div>
  `;

  const serviceBoxes = main.querySelectorAll(".serviceBox");
  const chaptersBox = serviceBoxes[0];
  const assignmentsBox = serviceBoxes[1];

  chaptersBox.onclick = showChaptersList;
  assignmentsBox.onclick = showAssignments;

  // Default message
  const content = document.getElementById("chapterContent");
  content.innerText = "Chapter dooro";
  content.style.textAlign = "center";
  content.style.color = "gray";
  content.style.fontWeight = "bold";
}

function showChaptersList() {
  const container = document.getElementById("chapterContent");

  container.innerHTML = `
    <h3 style="text-align:center; color:blue; margin-bottom:20px">Select a Chapter</h3>
    <div style="display:flex; justify-content:center; gap:25px; flex-wrap:wrap">
      
      <div id="btnCh7" class="chapterBox" style="
        border:2px solid blue; padding:30px; width:150px; 
        background:white; border-radius:12px; text-align:center; 
        cursor:pointer; font-weight:bold; transition:0.3s;
      ">
        <h4 style="color:blue; margin:0">Chapter 7</h4>
        <p style="font-size:12px; color:gray; margin-top:5px">Objects</p>
      </div>

      <div id="btnCh8" class="chapterBox" style="
        border:2px solid blue; padding:30px; width:150px; 
        background:white; border-radius:12px; text-align:center; 
        cursor:pointer; font-weight:bold; transition:0.3s;
      ">
        <h4 style="color:blue; margin:0">Chapter 8</h4>
        <p style="font-size:12px; color:gray; margin-top:5px">DOM</p>
      </div>

      <div id="btnCh9" class="chapterBox" style="
        border:2px solid blue; padding:30px; width:150px; 
        background:white; border-radius:12px; text-align:center; 
        cursor:pointer; font-weight:bold; transition:0.3s;
      ">
        <h4 style="color:blue; margin:0">Chapter 9</h4>
        <p style="font-size:12px; color:gray; margin-top:5px">Events</p>
      </div>

    </div>
  `;

  // Add hover & click events
  const boxes = container.querySelectorAll(".chapterBox");
  boxes.forEach(box => {
    box.onmouseover = () => { box.style.background = "#eff6ff"; box.style.transform = "translateY(-5px)"; };
    box.onmouseout = () => { box.style.background = "white"; box.style.transform = "translateY(0)"; };
  });

  document.getElementById("btnCh7").onclick = showChapter7;
  document.getElementById("btnCh8").onclick = showChapter8;
  document.getElementById("btnCh9").onclick = showChapter9;
}


function codeBox(title, code, id) {

  if (!window.originalCode) window.originalCode = {};
  if (!window.originalCode[id]) {
    window.originalCode[id] = code.trim();
  }

  return `
    <div style="
      border:2px solid blue;
      padding:15px;
      margin-bottom:20px;
      background:#f9f9f9
    ">
      <h3>${title}</h3>
      <textarea
        id="${id}"
        style="
          width:100%;
          height:120px;
          background:#000;
          color:#0f0;
          padding:10px;
          font-family:monospace;
        "
      >${code.trim()}</textarea>
      <div id="controls_${id}" style="margin-top:5px">
        <button onclick="runCode('${id}')">Run</button>
        <button onclick="resetCode('${id}')">Reset</button>
        <div
          id="out_${id}"
          style="
            margin-top:10px;
            padding:10px;
            background:#eee;
            min-height:30px;
            font-family:monospace;
            white-space: pre-wrap;
            border-left: 5px solid blue;
          "
        ></div>
      </div>
    </div>
  `;
}

function runCode(id) {
  const output = document.getElementById("out_" + id);
  output.textContent = "";

  // Reset DOM playground for Ch8/9 functionality before run
  // But wait! If we wipe it every time, we lose previous state?
  // User asked for "Run" to work. Usually running one snippet modifies the shared DOM.
  // Re-running resetDOMPlayground() clears previous modifications which is good for independent tests.
  resetDOMPlayground();

  const oldLog = console.log;
  console.log = function (...args) {
    const formattedArgs = args.map(arg => {
      if (typeof arg === "object" && arg !== null) {
        return JSON.stringify(arg, null, 2);
      }
      return String(arg);
    });
    output.textContent += formattedArgs.join(" ") + "\n";
    oldLog.apply(console, args);
  };

  try {
    const result = eval(document.getElementById(id).value);

    // If undefined/null but code ran, it's fine.
    // If result is a DOM node (provided Ch9 code returns elements eg 'btn;'), append to output.
    // If result is a DOM node (provided Ch9 code returns elements eg 'btn;'), append to output with a wrapper.
    if (result instanceof HTMLElement) {
      const wrapper = document.createElement("div");
      wrapper.style.marginTop = "10px";
      wrapper.style.padding = "10px";
      wrapper.style.borderTop = "1px solid #ccc";
      wrapper.innerHTML = "<strong>Interactive Element:</strong><br>";
      wrapper.appendChild(result);
      output.appendChild(wrapper);
    }


  } catch (e) {
    output.textContent += "Error: " + e.message + "\n";
  }

  console.log = oldLog;
}

function resetCode(id) {
  document.getElementById(id).value = window.originalCode[id];
  document.getElementById("out_" + id).innerHTML = "";
  resetDOMPlayground();
}

// ===== CHAPTER DATA ======
const chapter7 = [
  { title: "1. Object Literal", code: `const student = { name: "Ali", age: 20, grade: "A" };\nconsole.log("Student Object Created:", student);` },
  { title: "2. Access Property (Dot Notation)", code: `const student = { name: "Ali", age: 20, grade: "A" };\nconsole.log("Accessing name with Dot Notation:", student.name);` },
  { title: "3. Access Property (Bracket Notation)", code: `const student = { name: "Ali", age: 20, grade: "A" };\nconsole.log("Accessing age with Bracket Notation:", student["age"]);` },
  { title: "4. Modify Property", code: `const student = { name: "Ali", age: 20, grade: "A" };\nstudent.age = 21;\nconsole.log("Modified age to 21:", student.age);` },
  { title: "5. Add New Property", code: `const student = { name: "Ali", age: 20, grade: "A" };\nstudent.phone = "0612345678";\nconsole.log("Added phone property:", student.phone);` },
  { title: "6. Add Property using Bracket", code: `const student = { name: "Ali", age: 20, grade: "A" };\nstudent["nationality"] = "Somali";\nconsole.log("Added nationality property:", student.nationality);` },
  { title: "7. Object Method", code: `const car = {\n  brand: "Toyota",\n  year: 2020,\n  start: function () {\n    return "Car started";\n  }\n};\nconsole.log("Car object with start method created.");` },
  { title: "8. Call Object Method", code: `const car = {\n  brand: "Toyota",\n  year: 2020,\n  start: function () {\n    return "Car started";\n  }\n};\nconsole.log("Calling car.start():", car.start());` },
  { title: "9. Constructor Function", code: `function Person(name, age) {\n  this.name = name;\n  this.age = age;\n}\nconsole.log("Constructor function 'Person' defined.");` },
  { title: "10. Create Object using Constructor", code: `function Person(name, age) {\n  this.name = name;\n  this.age = age;\n}\nlet person1 = new Person("Ahmed", 25);\nconsole.log("Created person1 using constructor:", person1);` },
  { title: "11. Role of THIS keyword", code: `function User(username) {\n  this.username = username;\n}\nlet u1 = new User("admin");\nconsole.log("Created u1 with username:", u1.username);` },
  { title: "12. ES6 Class Syntax", code: `class Car {\n  constructor(brand, year) {\n    this.brand = brand;\n    this.year = year;\n  }\n}\nconsole.log("ES6 Class 'Car' defined.");` },
  { title: "13. Create Object from Class", code: `class Car {\n  constructor(brand, year) {\n    this.brand = brand;\n    this.year = year;\n  }\n}\nlet car1 = new Car("BMW", 2022);\nconsole.log("Created car1 from Class:", car1);` },
  { title: "14. for...in Loop", code: `const student = { name: "Ali", age: 21, grade: "A", phone: "0612345678", nationality: "Somali" };\nconsole.log("Iterating through student object:");\nfor (let key in student) {\n  console.log(key + ": " + student[key]);\n}` },
  { title: "15. Object.keys()", code: `const student = { name: "Ali", age: 21, grade: "A" };\nlet keys = Object.keys(student);\nconsole.log("Object Keys:", keys);` },
  { title: "16. Object.values()", code: `const student = { name: "Ali", age: 21, grade: "A" };\nlet values = Object.values(student);\nconsole.log("Object Values:", values);` },
  { title: "17. JSON Parse & Stringify", code: `const student = { name: "Ali", age: 21, grade: "A" };\nlet jsonData = JSON.stringify(student);\nconsole.log("Stringified JSON:", jsonData);\nlet objData = JSON.parse(jsonData);\nconsole.log("Parsed Object Name:", objData.name);` }
];

const chapter8 = [
  { title: "1. Select Element by ID", code: `let el = document.getElementById("content");\nconsole.log("Selected element by ID:", el);` },
  { title: "2. Change Text Color", code: `document.getElementById("content").style.color = "red";\nconsole.log("Changed text color of #content to red.");` },
  { title: "3. Change Background Color", code: `document.getElementById("content").style.backgroundColor = "blue";\nconsole.log("Changed background color of #content to blue.");` },
  { title: "4. Select Elements by Class Name", code: `let items = document.getElementsByClassName("box");\nconsole.log("Selected elements by class 'box':", items);` },
  { title: "5. Select Elements by Tag Name", code: `let paragraphs = document.getElementsByTagName("p");\nconsole.log("Selected elements by tag 'p':", paragraphs);` },
  { title: "6. querySelector by ID", code: `let el = document.querySelector("#content");\nconsole.log("Selected element via querySelector(#content):", el);` },
  { title: "7. querySelector by Class", code: `let box = document.querySelector(".box");\nconsole.log("Selected first element via querySelector(.box):", box);` },
  { title: "8. querySelector by Tag", code: `let firstP = document.querySelector("p");\nconsole.log("Selected first <p> tag via querySelector:", firstP);` },
  { title: "9. querySelectorAll", code: `let allP = document.querySelectorAll("p");\nconsole.log("Selected all <p> tags via querySelectorAll:", allP);` },
  { title: "10. Change Inner HTML", code: `document.getElementById("content").innerHTML = "<b>Hello DOM</b>";\nconsole.log("Changed innerHTML of #content to bold 'Hello DOM'.");` },
  { title: "11. Change Text Content", code: `document.getElementById("content").textContent = "Welcome";\nconsole.log("Changed textContent of #content to 'Welcome'.");` },
  { title: "12. Get Attribute", code: `let link = document.querySelector("a").getAttribute("href");\nconsole.log("Href attribute value:", link);` },
  { title: "13. Set Attribute", code: `document.querySelector("a").setAttribute("href", "https://google.com");\nconsole.log("Set href of link to https://google.com");` },
  { title: "14. Add Class", code: `document.getElementById("content").classList.add("active");\nconsole.log("Added class 'active' to #content. Current classes:", document.getElementById("content").className);` },
  { title: "15. Remove Class", code: `document.getElementById("content").classList.remove("active");\nconsole.log("Removed class 'active' from #content.");` },
  { title: "16. Toggle Class", code: `document.getElementById("content").classList.toggle("dark");\nconsole.log("Toggled class 'dark' on #content.");` },
  { title: "17. Create New Element", code: `let newP = document.createElement("p");\nnewP.textContent = "New Paragraph";\nconsole.log("Created new <p> element:", newP);` },
  { title: "18. Append Element", code: `let newP = document.createElement("p");\nnewP.textContent = "New Paragraph Appended";\ndocument.getElementById("domPlayground").appendChild(newP);\nconsole.log("Appended new <p> to #domPlayground.");` },
  { title: "19. Remove Element", code: `let el = document.getElementById("removeBox");\nif(el) {\n  el.remove();\n  console.log("Removed #removeBox.");\n} else {\n  console.log("#removeBox not found (already removed).");\n}` },
  { title: "20. Replace Element", code: `let newDiv = document.createElement("div");\nnewDiv.textContent = "Replaced Content";\nlet parent = document.getElementById("domPlayground");\nlet oldP = parent.querySelector("p");\nif(oldP) {\n  parent.replaceChild(newDiv, oldP);\n  console.log("Replaced first <p> with a <div>.");\n} else {\n  console.log("No <p> found to replace.");\n}` },
  { title: "21. Insert Before", code: `let p = document.createElement("p");\np.textContent = "Inserted Before Everything";\nlet parent = document.getElementById("domPlayground");\nparent.insertBefore(p, parent.firstChild);\nconsole.log("Inserted new <p> at the beginning of #domPlayground.");` },
  { title: "22. Click Event", code: `document.getElementById("btn").onclick = function() {\n  alert("Native Click Event Triggered");\n  console.log("Button clicked via .onclick");\n};\nconsole.log("Assigned .onclick event to #btn.");` },
  { title: "23. Add Event Listener", code: `document.getElementById("btn").addEventListener("click", function() {\n  alert("AddEventListener Click Triggered");\n  console.log("Button clicked via .addEventListener");\n}, { once: true });\nconsole.log("Attached click listener to #btn.");` },
  { title: "24. Mouse Over Event", code: `document.getElementById("content").addEventListener("mouseover", function() {\n  this.style.color = "orange";\n  console.log("Mouse over #content! Color changed to orange.");\n}, { once: true });\nconsole.log("Hover over #content to see effect.");` },
  { title: "25. Input Event", code: `document.getElementById("input").addEventListener("input", function() {\n  console.log("Input changed! Current value:", this.value);\n});\nconsole.log("Type in the input box to see values in console.");` }
];

const chapter9 = [
  { title: "1. Click Event", code: `document.getElementById("btn").addEventListener("click", function () {\n  alert("Button clicked");\n  console.log("Button clicked!");\n}, { once: true });\nconsole.log("Click the button in the playground.");` },
  { title: "2. Double Click Event", code: `document.getElementById("btn").addEventListener("dblclick", function () {\n  alert("Double clicked");\n  console.log("Button double clicked!");\n}, { once: true });\nconsole.log("Double click the button in the playground.");` },
  { title: "3. Mouse Over Event", code: `document.getElementById("box").addEventListener("mouseover", function () {\n  this.style.backgroundColor = "yellow";\n  console.log("Mouse over the box!");\n}, { once: true });\nconsole.log("Hover over the box.");` },
  { title: "4. Mouse Out Event", code: `document.getElementById("box").addEventListener("mouseout", function () {\n  this.style.backgroundColor = "white";\n  console.log("Mouse left the box!");\n}, { once: true });\nconsole.log("Move mouse out of the box.");` },
  { title: "5. Keydown Event", code: `document.addEventListener("keydown", function (e) {\n  console.log("Key down: " + e.key);\n}, { once: true });\nconsole.log("Press any key.");` },
  { title: "6. Keyup Event", code: `document.addEventListener("keyup", function (e) {\n  console.log("Key up: " + e.key);\n}, { once: true });\nconsole.log("Release any key.");` },
  { title: "7. Focus Event", code: `document.getElementById("input").addEventListener("focus", function () {\n  this.style.border = "2px solid green";\n  console.log("Input focused!");\n}, { once: true });\nconsole.log("Click inside the input box.");` },
  { title: "8. Blur Event", code: `document.getElementById("input").addEventListener("blur", function () {\n  this.style.border = "2px solid red";\n  console.log("Input lost focus!");\n}, { once: true });\nconsole.log("Click outside the input box after focusing.");` },
  { title: "9. Change Event", code: `document.getElementById("select").addEventListener("change", function () {\n  alert("Value changed to: " + this.value);\n  console.log("Selection changed!");\n}, { once: true });\nconsole.log("Change the dropdown value.");` },
  { title: "10. Input Event", code: `document.getElementById("input").addEventListener("input", function () {\n  console.log("Current input value: " + this.value);\n});\nconsole.log("Type in the input box.");` },
  { title: "11. Submit Event", code: `document.getElementById("form").addEventListener("submit", function (e) {\n  e.preventDefault();\n  alert("Form submitted");\n  console.log("Form submission prevented and handled.");\n}, { once: true });\nconsole.log("Click the submit button.");` },
  { title: "12. Load Event", code: `window.addEventListener("load", function () {\n  console.log("Page fully loaded (Simulated)");\n}, { once: true });\nconsole.log("Note: Load event usually fires on initial page load.");` },
  { title: "13. DOMContentLoaded Event", code: `document.addEventListener("DOMContentLoaded", function () {\n  console.log("HTML loaded (Simulated)");\n}, { once: true });\nconsole.log("Note: DOMContentLoaded fires when HTML is parsed.");` },
  { title: "14. Resize Event", code: `window.addEventListener("resize", function () {\n  console.log("Window resized!");\n}, { once: true });\nconsole.log("Try resizing your browser window.");` },
  { title: "15. Scroll Event", code: `window.addEventListener("scroll", function () {\n  console.log("Page scrolling...");\n}, { once: true });\nconsole.log("Try scrolling the page.");` },
  { title: "16. Inline Click Event", code: `const btn = document.createElement("button");\nbtn.innerText = "Click Me (Inline Style)";\nbtn.setAttribute("onclick", "alert('Inline click triggered!')");\nconsole.log("Created element with inline onclick attribute.");\nbtn;` },
  { title: "17. Event Delegation", code: `document.getElementById("list").addEventListener("click", function (e) {\n  if (e.target.tagName === "LI") {\n    alert("Item clicked: " + e.target.textContent);\n    console.log("Delegated click on: " + e.target.textContent);\n  }\n}, { once: true });\nconsole.log("Click on any list item in the playground.");` }
];

function showGenericChapter(title, data, idPrefix) {
  const container = document.getElementById("chapterContent");

  let html = "<h2>" + title + "</h2>";

  // Playground injection
  if (idPrefix === "c8" || idPrefix === "c9") {
    html += `<div id="domPlayground" style="display:none; border:1px dashed #ccc; padding:10px; margin-bottom:20px;"></div>`;
  }

  data.forEach((item, index) => {
    html += codeBox(item.title, item.code, idPrefix + "_" + (index + 1));
  });

  html += `
    <button onclick="showChaptersList()" style="
      display:block;
      width:100%;
      padding:15px;
      margin-top:20px;
      background:blue;
      color:white;
      font-size:18px;
      font-weight:bold;
      border:none;
      border-radius:8px;
      cursor:pointer;
    ">⬅ Back to Chapters</button>
  `;
  container.innerHTML = html;
}

function showChapter7() { showGenericChapter("Chapter 7 – JavaScript Objects", chapter7, "c7"); }
function showChapter8() {
  showGenericChapter("Chapter 8 – Document Object Model (DOM)", chapter8, "c8");
  setTimeout(resetDOMPlayground, 100);
}
function showChapter9() {
  showGenericChapter("Chapter 9 – JavaScript Events & Validation", chapter9, "c9");
  setTimeout(resetDOMPlayground, 100);
}

function resetDOMPlayground() {
  const box = document.getElementById("domPlayground");
  if (!box) return;

  // This hidden structure provides the elements referenced by Ch8/9 code
  box.innerHTML = `
    <div id="hiddenControls">
      <h3 id="title">Original Title</h3>
      <div id="box" class="box" style="border:1px solid black; padding:10px; margin:5px 0;">Hover Me (#box)</div>
      <div id="container" style="border:1px dashed gray; min-height:20px; padding:5px; margin:5px 0;">#container</div>
      
      <div id="removeBox" style="background:#fcc; padding:5px;">I will be removed</div>
      
      <img id="img" src="" alt="placeholder" style="display:none">
      <a id="myLink" href="#">My Link</a>
      <div id="message">Original Message</div>
      <div id="content">Original Content</div>

      <p class="item">Item 1</p>
      <p class="item">Item 2</p>

      <button id="btn">Click/DblClick Me</button>
      <input id="input" placeholder="Type here">
      
      <select id="select">
        <option value="1">Option 1</option>
        <option value="2">Option 2</option>
      </select>
      
      <form id="form">
        <input type="text" placeholder="Form input">
        <button type="submit">Submit</button>
      </form>
      
      <ul id="list" style="border:1px solid #ccc; padding:10px; margin-top:10px">
        <li style="cursor:pointer">List Item A (Click me)</li>
        <li style="cursor:pointer">List Item B (Click me)</li>
      </ul>
    </div>
  `;
}


function showAssignments() {
  const container = document.getElementById("chapterContent");

  container.innerHTML = `
    <h2>Assignments – JavaScript Objects</h2>

    ${codeBox("Assignment 1 – Objects Basics", `
let student1 = new Object();
student1.name = "abdiweli";
student1.age = 18;
student1.major = "IT";

console.log("Student 1 Created:\\nName: " + student1.name + "\\nAge: " + student1.age + "\\nMajor: " + student1.major);

let student2 = {
  name: "hodan",
  age: 23,
  major: "Computer Science"
};

console.log("Student 2 Created:\\nName: " + student2.name + "\\nAge: " + student2.age + "\\nMajor: " + student2.major);

function Student(name, age, major) {
  this.name = name;
  this.age = age;
  this.major = major;
}

let students = [];
for (let i = 1; i <= 3; i++) {
  students.push(new Student("Student" + i, 18 + i, "Major" + i));
}

console.log("Generated Students List:");
students.forEach(s => console.log("- " + s.name + " (" + s.age + " years old)"));

console.log("Accessing Student 2:\\nName property: " + student2.name + "\\nAge property: " + student2["age"]);
`, "a1")}

    ${codeBox("Assignment 2 – Object Methods & JSON", `
let car = {
  brand: "Toyota",
  model: "surf",
  year: 2008,
  color: "black"
};

console.log("Initial Car: " + car.brand + " " + car.model + " (" + car.year + ")");

car.brand = "toyota";
car["year"] = 2018;
console.log("Modified Car: " + car.brand + " " + car.model + " (" + car.year + ")");

car.speed = "130km/h";
car["fuelType"] = "fullPetrol";
console.log("Added Specs: Speed=" + car.speed + ", Fuel=" + car.fuelType);

let Car = {
  brand: "surf",
  information: function () {
    console.log("Method Output: hello, where is my new car car " + this.brand);
  }
};
Car.information();

console.log("Looping through Car properties:");
for (let key in car) {
  console.log(" -> " + key + ": " + car[key]);
}

let jsonString = JSON.stringify(car);
console.log("JSON String Format:\\n" + jsonString);

let obj = JSON.parse(jsonString);
console.log("Parsed back to Object (Brand): " + obj.brand);
`, "a2")}

     ${codeBox("Assignment 3 – Object.keys()", `
let user = { name: "abdiweli", age: 24, city: "Mogadishu city" };
console.log("Keys available in User object: " + Object.keys(user).join(", "));
`, "a3")}

    ${codeBox("Assignment 4 – Object.values()", `
let user = { name: "aweys", age: 20, city: "Mogadishu" };
console.log("Values in User object: " + Object.values(user).join(", "));
`, "a4")}

    ${codeBox("Assignment 5 – Object.entries()", `
let user = { name: "Ali", age: 20 };
console.log("Key-Value Pairs:");
Object.entries(user).forEach(([k, v]) => {
  console.log(k + " = " + v);
});
`, "a5")}

    ${codeBox("Assignment 6 – Delete Property", `
let car = { brand: "BMW", year: 2010 };
console.log("Before Delete: Year is " + car.year);
delete car.year;
console.log("After Delete: Year is " + car.year);
`, "a6")}

    ${codeBox("Assignment 7 – Check Property", `
let phone = { brand: "iphone", price: 650 };
let hasBrand = "brand" in phone;
console.log("Does phone have 'brand' property? " + hasBrand);
`, "a7")}

    ${codeBox("Assignment 8 – Nested Object", `
let school = {
  name: "JUST",
  student: {
    name: "abdiweli",
    age: 18
  }
};
console.log("School Name: " + school.name);
console.log("Nested Student Name: " + school.student.name);
`, "a8")}

    ${codeBox("Assignment 9 – Object Method this", `
let person = {
  name: "hodan",
  greet() {
    console.log("Greeting Method: Hello " + this.name);
  }
};
person.greet();
`, "a9")}

    ${codeBox("Assignment 10 – for...in Loop", `
let book = { title: "JS Guide", pages: 150};
console.log("Book Details Loop:");
for (let key in book) {
  console.log(key + ": " + book[key]);
}
`, "a10")}

    ${codeBox("Assignment 11 – Constructor Function", `
function Car(brand, year) {
  this.brand = brand;
  this.year = year;
}
let c1 = new Car("surf", 2012);
console.log("New Car Constructed: " + c1.brand + " (" + c1.year + ")");
`, "a11")}

    ${codeBox("Assignment 12 – Array of Objects", `
let users = [
  { name: "abdiweli", age: 18},
  { name: "hodan", age: 24 }
];
console.log("User List from Array:");
users.forEach(u => console.log("- " + u.name));
`, "a12")}

    ${codeBox("Assignment 13 – Filter Objects", `
let users = [
  { name: "abdiweli", age: 20 },
  { name: "hodan", age: 25 },
  { name: "Hassan", age: 22 }
];
let adults = users.filter(u => u.age >= 21);
console.log("Filtered Adults (21+):");
adults.forEach(u => console.log(u.name + " is " + u.age));
`, "a13")}

    ${codeBox("Assignment 14 – Map Objects", `
let users = [
  { name: "Ali", age: 20 },
  { name: "Hodan", age: 19 }
];
let names = users.map(u => u.name);
console.log("Mapped Names Array: " + names.join(", "));
`, "a14")}

    ${codeBox("Assignment 15 – Object Spread", `
let a = { x: 1 };
let b = { y: 2 };
let c = { ...a, ...b };
console.log("Merged Object (Spread): x=" + c.x + ", y=" + c.y);
`, "a15")}

    ${codeBox("Assignment 16 – JSON.parse()", `
let data = '{"name":"Abdiweli","age":20}';
let obj = JSON.parse(data);
console.log("Parsed JSON: " + obj.name + " is " + obj.age);
`, "a16")}

    ${codeBox("Assignment 17 – JSON.stringify()", `
let obj = { name: "Ali", age: 20 };
console.log("Stringified JSON: " + JSON.stringify(obj));
`, "a17")}

    ${codeBox("Assignment 18 – Object.freeze()", `
let obj = { name: "abdiweli" };
Object.freeze(obj);
obj.name = "Ahmed";  
console.log("Freezed Object Name (should allow no change): " + obj.name);
`, "a18")}

    ${codeBox("Assignment 19 – Object.seal()", `
let obj = { age: 20 };
Object.seal(obj);
obj.age = 25;   
obj.newProp = "Test";  
console.log("Sealed Object Age (changed): " + obj.age);
console.log("Sealed Object newProp (should be undefined): " + obj.newProp);
`, "a19")}

    ${codeBox("Assignment 20 – hasOwnProperty()", `
let obj = { name: "Abdiweli" };
console.log("Does object have 'name'? " + obj.hasOwnProperty("name"));
`, "a20")}

    ${codeBox("Assignment 21 – Student Management", `
function Student(name, age, grade) {
  this.name = name;
  this.age = age;
  this.grade = grade;
}

let students = [];
students.push(new Student("abdiweli", 18, "A"));
students.push(new Student("hodan", 19, "B"));
students.push(new Student("abdikarin", 20, "A"));

console.log("All Students:");
students.forEach(s => {
  console.log("- " + s.name + " [" + s.grade + "]");
});

let gradeA = students.filter(s => s.grade === "A");
console.log("\\nStudents with Grade A:");
gradeA.forEach(s => console.log(s.name));
`, "a21")}
  `;
}



function showAboutMe() {
  main.innerHTML = `
    <h2 style="text-align:center;margin-bottom:20px">About Me</h2>

    <div style="
      max-width:480px;
      margin:0 auto;
      border:2px solid #1e90ff;
      padding:25px;
      border-radius:15px;
      background:#ffffff;
      text-align:center;
      box-shadow:0 8px 20px rgba(0,0,0,0.15);
      font-family:Arial, sans-serif
    ">
      <!-- IMAGE -->
      <img 
        src="WhatsApp Image 2026-01-06 at 03.49.08.jpeg"
        alt="My Photo"
        style="
          width:140px;
          height:140px;
          border-radius:50%;
          object-fit:cover;
          border:4px solid #1e90ff;
          margin-bottom:15px
        "
      >

      <!-- NAME -->
      <h3 style="margin:10px 0;color:#1e90ff">
        Abdiweli Abdikhadir Abdi Ahmed
      </h3>

      <!-- INFO -->
      <p><b>subject:</b> javscript</p>
      <p><b>University:</b> JUST</p>
      <p><b>Class:</b> CNS242</p>
      <p><b>ID:</b> C6240184</p>
      <p><b>Email:</b> cabdiweli.1822@gmail.com</p>
      <p><b>Phone:</b> 612521822</p>
      <p><b>Teacher:</b> Jamilla Hassan Mohamett</p>
      <p><b>Skills:</b> Graphic Design video editing</p>

      <!-- LINKS (NORMAL VIEW) -->
       <p><b>links:</b>
      <div style="margin-top:15px;font-size:14px">
        <a href=" https://www.booking.com" target="_blank">
           https://www.booking.com
        </a>
        <br>
        <a href="https://www.expedia.com" target="_blank">
          https://www.expedia.com
        </a>
      </div>
    </div>
  `;
}



function showContact() {
  main.innerHTML = `
    <h2 style="text-align:center">Contact Us</h2>

    <form id="contactForm"
      style="width:300px;margin:20px auto;display:flex;flex-direction:column;gap:10px">
      
      <input id="name" placeholder="Full Name">
      <input id="email" placeholder="Email">
      <textarea id="message" placeholder="Your Message"></textarea>

      <span id="error" style="color:red;font-size:14px"></span>
      <button type="submit">Submit</button>
    </form>
  `;

  const form = document.getElementById("contactForm");
  const error = document.getElementById("error");

  form.onsubmit = e => {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if (name === "" || email === "" || message === "") {
      error.textContent = "Fadlan dhammaan meelaha buuxi.";
      return;
    }

    if (!email.includes("@")) {
      error.textContent = "Email sax ah geli.";
      return;
    }

    error.style.color = "green";
    error.textContent = "waxad soo gelise xog sax ah wana mahadsanthyy keli cabashadaada";

    setTimeout(() => {
      error.textContent = "waxan kaga soo jawaabi doonaa sida uku dhaqsiyaha badan";
      form.reset();
    }, 3000);
  };
}

// ===== NAV ITEMS =====
const navItems = [
  { name: "HOME", action: showHome },
  { name: "SERVICE", action: showService },
  { name: "ABOUT ME", action: showAboutMe },
  { name: "CONTACT US", action: showContact }
];

// ===== DESKTOP LINKS =====
navItems.forEach(item => {
  const link = document.createElement("a");
  link.textContent = item.name;
  link.href = "#";
  link.style.textDecoration = "none";
  link.style.color = "black";

  link.onclick = e => {
    e.preventDefault();
    item.action();
  };

  desktopNav.appendChild(link);
});

// ===== SIDE NAV LINKS =====
navItems.forEach(item => {
  const link = document.createElement("a");
  link.textContent = item.name;
  link.href = "#";
  link.style.padding = "15px";
  link.style.fontSize = "15px";
  link.style.textDecoration = "none";
  link.style.color = "white";
  link.style.borderBottom = "1px solid #333";

  link.onmouseenter = () => {
    link.style.background = "#222";
  };
  link.onmouseleave = () => {
    link.style.background = "black";
  };

  link.onclick = e => {
    e.preventDefault();
    item.action();
    sideNav.style.left = "-220px";
  };

  sideNav.appendChild(link);
});

// ===== TOGGLE =====
menuBtn.onclick = () => {
  sideNav.style.left =
    sideNav.style.left === "0px" ? "-220px" : "0px";
};

// ================= FOOTER =================
const footer = document.createElement("footer");

// style
footer.style.width = "100%";
footer.style.background = "blue";
footer.style.color = "white";
footer.style.textAlign = "center";
footer.style.padding = "15px 10px";
footer.style.fontSize = "14px";
footer.style.fontWeight = "bold";
footer.style.position = "fixed";
footer.style.bottom = "0";
footer.style.left = "0";
footer.style.zIndex = "999";

// content
footer.innerHTML = `
  <div>home of education</div>
`;

// si uusan footer u daboolin content-ka
document.body.style.paddingBottom = "70px";

document.body.appendChild(footer);
// =========================================

// ===== DEFAULT PAGE =====
showHome();