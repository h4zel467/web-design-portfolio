// Each entry corresponds to one assignment in the semester index.
const projects = [
  {
    tool: "HTML",
    alt: "Home, About and Contact links above a coming soon message and a meme",
    note: "I started with three HTML pages and linked them through a simple navigation bar. The home page used the browser’s default type and spacing. A meme filled the space below my “coming soon” message."
  },
  {
    tool: "CSS Flexbox",
    alt: "Personal About page with a narrow navigation column, black borders and a row of drawings",
    note: "I used Flexbox to separate the navigation from the main content. The black borders show where each box begins and ends. On the About page, I arranged my drawings in a row beneath a table of favorites.",
    pair: 2, label: "See the same page after styling"
  },
  {
    tool: "Typography & link states",
    alt: "The revised About page with green links, a cream background and more space",
    note: "I removed the borders and used padding to separate the columns. I paired Georgia body text with Arial headings and gave links different colors for hover, visited and active states. Keyboard focus gets an orange outline.",
    pair: 1, label: "See the original layout"
  },
  {
    tool: "Figma",
    alt: "Annaki desktop mockup with menu and shopping icons around a pink logo",
    note: "I designed desktop and phone versions of a landing page for Annaki, a fictional clothing brand in Splatoon. The desktop concept puts an open fashion magazine below a black toolbar. I used the pink logo as the link between the two.",
    pair: 4, label: "See the coded homepage"
  },
  {
    tool: "CSS Grid",
    alt: "Annaki homepage with a black navigation bar above a pink fashion spread",
    note: "I translated the mockup into a five-page fan site for Annaki, a fashion brand in Splatoon. CSS Grid holds the logo in the center while the navigation sits on the right. Smaller English labels help readers decode the stylized lettering.",
    pair: 3, label: "Compare with the Figma mockup"
  },
  {
    tool: "Bootstrap",
    alt: "Clear Flight NYC homepage with a bird perched on a branch above the mission statement",
    note: "Clear Flight NYC explains how to prevent birds from flying into windows. I split the site into Home, Learning Center and Donate. A shared green navigation bar connects the three pages, and a Bootstrap carousel introduces the issue through photographs."
  },
  {
    tool: "jQuery",
    alt: "Five Annaki shirts with a red Choker Tee enlarged in the center between navigation arrows",
    note: "I revisited Annaki and turned a static row of five shirts into a carousel. Clicking a shirt or swiping brings it to the center and updates its name. I also added email validation and feedback to the newsletter form without sending any data."
  }
];

const buttons = document.querySelectorAll("nav button");
const preview = document.querySelector("article img");
const compare = document.querySelector("#compare");
let current = 4;

function showProject(index) {
  current = index;
  const project = projects[index];
  buttons.forEach(function(button, i) {
    button.setAttribute("aria-pressed", i === index);
  });
  preview.src = "images/" + (index + 1) + ".jpg";
  preview.alt = project.alt;
  document.querySelector(".bar a").href = preview.src;
  document.querySelector("#number").textContent = "HW 0" + (index + 1);
  document.querySelector("#tool").textContent = project.tool;
  document.querySelector("#title").textContent = buttons[index].lastChild.textContent;
  document.querySelector("#note").textContent = project.note;
  compare.hidden = project.pair === undefined;
  if (!compare.hidden) {
    compare.textContent = project.label + " ⇄";
  }
}

buttons.forEach(function(button, index) {
  button.onclick = function() { showProject(index); };
});
compare.onclick = function() { showProject(projects[current].pair); };
document.querySelector("#next").onclick = function() {
  showProject(current === 6 ? 0 : current + 1);
};
document.querySelector("#prev").onclick = function() {
  showProject(current === 0 ? 6 : current - 1);
};
showProject(current);
