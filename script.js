const projectDetails = [
  {
    title: "Your first security project",
    summary: "Use this case study to explain a real project you completed. Replace every prompt below with your own work and evidence before publishing.",
    sections: [
      ["WHAT WAS THE PROJECT?", "Describe the system, scenario, investigation, or security task. Keep the explanation understandable to a non-specialist."],
      ["WHY DID YOU DO IT?", "Explain what sparked your interest or what problem you wanted to understand."],
      ["OBJECTIVE", "State the specific question you set out to answer or the result you wanted to achieve."],
      ["TOOLS & TECHNOLOGIES", "List only tools you actually used, including platforms, operating systems, and relevant technologies."],
      ["WHAT I DID", "Walk through your process: preparation, steps taken, observations, decisions, and troubleshooting."],
      ["SKILLS DEVELOPED", "Identify technical and transferable skills you practiced, and explain how."],
      ["OUTCOME", "Describe the result honestly. Include what worked, what did not, and what you would improve."],
      ["REAL-WORLD RELEVANCE", "Connect the work to a security task or responsibility an organization might encounter."]
    ]
  },
  {
    title: "Document a hands-on lab",
    summary: "A practical lab write-up should show your reasoning and learning — not simply state that a room or exercise was completed.",
    sections: [
      ["WHAT WAS THE LAB?", "Name the platform, room, exercise, and scenario. Include a link only if it is public and safe to share."],
      ["WHY I CHOSE IT", "Explain which skill or security concept you wanted to practice."],
      ["OBJECTIVE", "Describe the learning goal or challenge presented by the lab."],
      ["TOOLS & TECHNOLOGIES", "List the tools and technologies you actually used during the exercise."],
      ["WHAT I DID", "Summarize your workflow and key observations without exposing flags, answers, or restricted material where prohibited."],
      ["SKILLS DEVELOPED", "Identify the concepts and practical techniques you practiced."],
      ["OUTCOME", "Record completion status, important takeaways, and remaining questions. Do not call a lab a certification."],
      ["REAL-WORLD RELEVANCE", "Explain where the concepts could apply in a defensive or operational security environment."]
    ]
  },
  {
    title: "Share a security analysis",
    summary: "Use this case study for an independent investigation, security concept explanation, or analysis based on reputable public information.",
    sections: [
      ["WHAT DID I ANALYZE?", "Identify the topic, technology, event, or security question you examined."],
      ["WHY THIS TOPIC?", "Explain why it matters to you or to the security community."],
      ["OBJECTIVE", "State what you wanted to understand, compare, or communicate."],
      ["SOURCES & TOOLS", "List the public sources and tools actually used. Credit original authors and researchers."],
      ["WHAT I DID", "Describe your research method, analysis, and how you checked your understanding."],
      ["SKILLS DEVELOPED", "Highlight research, critical thinking, communication, or technical skills practiced."],
      ["OUTCOME", "Summarize your findings and any limitations in your analysis."],
      ["REAL-WORLD RELEVANCE", "Explain how the topic relates to protecting users, data, or systems."]
    ]
  }
];

const modal = document.getElementById("project-modal");
const modalTitle = document.getElementById("modal-title");
const modalSummary = document.getElementById("modal-summary");
const caseGrid = document.getElementById("case-grid");
const modalNumber = document.getElementById("modal-number");
let lastFocusedElement = null;

document.querySelectorAll(".project-card").forEach((card) => {
  card.addEventListener("click", () => {
    const index = Number(card.dataset.project);
    const project = projectDetails[index];
    if (!project) return;
    lastFocusedElement = card;
    modalTitle.textContent = project.title;
    modalSummary.textContent = project.summary;
    modalNumber.textContent = `/ 0${index + 1}`;
    caseGrid.replaceChildren();
    project.sections.forEach(([heading, body]) => {
      const item = document.createElement("article");
      item.className = "case-item";
      const title = document.createElement("h3");
      title.textContent = heading;
      const paragraph = document.createElement("p");
      paragraph.textContent = body;
      item.append(title, paragraph);
      caseGrid.append(item);
    });
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    modal.querySelector(".modal-close").focus();
  });
});

function closeModal() {
  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
  if (lastFocusedElement) lastFocusedElement.focus();
}
modal.querySelectorAll("[data-close-modal]").forEach((element) => element.addEventListener("click", closeModal));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && modal.classList.contains("is-open")) closeModal();
});

const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".main-nav");
menuButton.addEventListener("click", () => {
  const isOpen = navigation.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});
navigation.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navigation.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  });
});

document.getElementById("year").textContent = new Date().getFullYear();
