const projects = [
  {
    name: "Bumperbot",
    description: "In progress. A differential-drive mobile robot in ROS 2 Jazzy and C++, designed to run on a Raspberry Pi and Arduino and to be simulated in Gazebo. The workspace is set up, with odometry, sensor fusion, SLAM, and Nav2 navigation on the roadmap. Robot design adapted from AntoBrandi's Bumperbot.",
    language: "C++",
    category: "robotics",
    video: null,
    url: "https://github.com/keyonai/bumperbot"
  },
  {
    name: "ROS 2 Odometry and Control",
    description: "In progress. Learning differential-drive robot fundamentals in ROS 2 Jazzy with Python. So far it has publisher, subscriber, and parameter nodes and a URDF robot model viewed in RViz. Currently adding a can on top of the robot and launching it in Gazebo, with odometry and Kalman filter sensor fusion planned. Robot design adapted from AntoBrandi's Bumperbot.",
    language: "Python",
    category: "robotics",
    video: null,
    url: "https://github.com/keyonai/ros2-odometry-control"
  },
  {
    name: "Document Q&A RAG API Service",
    description: "FastAPI service for asking questions about pharmaceutical PDFs. It splits a file into separate documents, classifies each one, and answers with page citations using a local Qwen 2.5 model. Scored 20/20 on a 20-question evaluation, with tests, CI, and Docker.",
    language: "Python",
    category: "ai-rag",
    video: null,
    url: "https://github.com/keyonai/Document-Q-A-RAG-API-Service",
    related: {
      text: "The API version of my",
      name: "Document Q&A notebook",
      url: "https://github.com/keyonai/Document-Q-A-System-with-Intelligent-RAG-Pipeline"
    }
  },
  {
    name: "Predictive Maintenance RUL Turbofan",
    description: "Predicts how many cycles a jet engine has left before failure using NASA's C-MAPSS data. A PyTorch LSTM (test RMSE 14.75) beat a Random Forest baseline (18.15) by about 19%.",
    language: "Python",
    category: "ai-rag",
    video: null,
    url: "https://github.com/keyonai/Predictive-Maintenance-RUL-Turbofan"
  },
  {
    name: "Time Series Anomaly Detection Pump Sensor Data",
    description: "Unsupervised anomaly detection that flags abnormal pump sensor behavior ahead of failures. An LSTM autoencoder caught 3 of 7 failures with a 0.3% false positive rate, compared with 1 of 7 and 2.5% for Isolation Forest.",
    language: "Python",
    category: "ai-rag",
    video: null,
    url: "https://github.com/keyonai/Time-Series-Anomaly-Detection-Pump-Sensor-Data-"
  },
  {
    name: "Document Q&A System with Intelligent RAG Pipeline",
    description: "Extern final project. Ask plain-English questions about pharmaceutical PDFs: it classifies pages by document type, routes each question to a matching FAISS index, and answers with cited sources using a 4-bit Qwen 2.5 7B in a Gradio app.",
    language: "Python",
    category: "ai-rag",
    video: "videos/document-qa-demo.mp4",
    url: "https://github.com/keyonai/Document-Q-A-System-with-Intelligent-RAG-Pipeline",
    related: {
      text: "Later rebuilt as a",
      name: "RAG API service",
      url: "https://github.com/keyonai/Document-Q-A-RAG-API-Service"
    }
  },
  {
    name: "Page Level Metadata with Open Source",
    description: "Finds where each document starts and ends inside a multi-document pharmaceutical PDF and labels every page with its document type, using Mistral-7B with no API key.",
    language: "Python",
    category: "ai-rag",
    video: null,
    url: "https://github.com/keyonai/page-level-metadata-with-opensource"
  },
  {
    name: "RAG Chatbot Experiments",
    description: "Three notebooks exploring Retrieval-Augmented Generation with LlamaIndex: a basic Gemini chatbot, a full RAG pipeline, and a version built on open-source models.",
    language: "Python",
    category: "ai-rag",
    video: null,
    url: "https://github.com/keyonai/RAG-chatbot-experiments"
  },
  {
    name: "PyTorch ML Projects",
    description: "An ongoing series of five PyTorch projects I'm building as time allows to keep up my skills and understanding. The first classifies rice type from tabular grain measurements (about 18,000 rows) with 98.75% test accuracy.",
    language: "Python",
    category: "ai-rag",
    video: null,
    url: "https://github.com/keyonai/pytorch-ml-projects"
  },
  {
    name: "Loan Approval Prediction ML",
    description: "Trains and compares four classifiers on loan approval data: Logistic Regression, K-Nearest Neighbors, Random Forest, and Support Vector Classifier.",
    language: "Python",
    category: "ai-rag",
    video: null,
    url: "https://github.com/keyonai/loan-approval-prediction-ml"
  },
  {
    name: "Image Segmentation SAM",
    description: "Click any object in an image, video, or webcam feed and Meta's Segment Anything Model (MobileSAM by default) draws a pixel-accurate mask around it.",
    language: "Python",
    category: "computer-vision",
    video: null,
    url: "https://github.com/keyonai/image-segmentation-sam"
  },
  {
    name: "Optical Flow C++",
    description: "Real-time motion visualization in C++ using the RAFT optical flow model (LibTorch) on webcam frames, with arrows for movement and color for direction.",
    language: "C++",
    category: "computer-vision",
    video: null,
    url: "https://github.com/keyonai/optical-flow-cpp"
  },
  {
    name: "OCR Practice",
    description: "Side-by-side comparison of Tesseract, PaddleOCR, and EasyOCR on real documents, with bounding box visualization and a scanned PDF analysis.",
    language: "Python",
    category: "computer-vision",
    video: null,
    url: "https://github.com/keyonai/OCR-practice"
  },
  {
    name: "Air Drawing MediaPipe",
    description: "Draw in the air with your webcam: MediaPipe hand tracking lets you point to draw, use a peace sign to erase, make a fist to lift the pen, and hover to change colors.",
    language: "Python",
    category: "computer-vision",
    video: null,
    url: "https://github.com/keyonai/air-drawing-mediapipe"
  },
  {
    name: "YOLO MiDaS C++",
    description: "Real-time C++ app combining YOLOv8 object detection with MiDaS depth estimation, labeling each detected object as Close, Mid, or Far by its relative depth in the scene.",
    language: "C++",
    category: "computer-vision",
    video: null,
    url: "https://github.com/keyonai/yolo-midas-cpp"
  },
  {
    name: "Depth Estimation MiDaS PyTorch",
    description: "Generates a depth map from a single RGB image or webcam feed using Intel's MiDaS model, with no depth camera needed.",
    language: "Python",
    category: "computer-vision",
    video: null,
    url: "https://github.com/keyonai/depth-estimation-midas-pytorch"
  },
  {
    name: "Robot Perception YOLO OpenCV",
    description: "Real-time object detection with YOLOv8 and OpenCV, showing bounding boxes, class labels, and confidence scores, built as part of a robotics perception pipeline.",
    language: "Python",
    category: "computer-vision",
    video: null,
    url: "https://github.com/keyonai/robot-perception-yolo-opencv"
  },
  {
    name: "Image Preprocessing OpenCV",
    description: "Cleans up a noisy scanned document with OpenCV using denoising, contrast enhancement, and Otsu thresholding.",
    language: "Python",
    category: "computer-vision",
    video: null,
    url: "https://github.com/keyonai/image-preproccesing-opencv"
  },
  {
    name: "License Plate Recognition",
    description: "Extracts license plate text from vehicle photos with OpenCV, running Tesseract and EasyOCR on the same images to compare results.",
    language: "Python",
    category: "computer-vision",
    video: null,
    url: "https://github.com/keyonai/License-Plate-Recognition"
  }
];

const categoryLabels = {
  "ai-rag": "Applied AI/ML",
  "computer-vision": "Computer Vision",
  "robotics": "Robotic Software"
};

// Add entries as { name, issuer, date, url } (url is optional).
const certifications = [
  {
    name: "Pfizer Advanced: AI-Powered Document Insights & Data Extraction Externship",
    issuer: "Certificate of completion from Extern",
    date: "September 7, 2026",
    url: "certificates/pfizer-externship-certificate.pdf"
  },
  {
    name: "AWS Certified AI Practitioner",
    issuer: "Amazon Web Services",
    date: "Planned for February 2027"
  },
  {
    name: "AWS Certified Developer - Associate",
    issuer: "Amazon Web Services",
    date: "Planned for March 2027"
  }
];

const certGrid = document.getElementById("cert-grid");

if (certifications.length === 0) {
  certGrid.innerHTML = `
    <div class="card placeholder">
      <h3>Coming soon</h3>
      <p>Certificates and certifications will be listed here.</p>
    </div>
  `;
} else {
  certifications.forEach(c => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <h3>${c.name}</h3>
      <p>${c.issuer}</p>
      <span class="lang">${c.date}</span>
      ${c.url ? `<a class="card-link" href="${c.url}" target="_blank" rel="noopener">View certificate &rarr;</a>` : ""}
    `;
    certGrid.appendChild(card);
  });
}

const grid = document.getElementById("project-grid");
const categoryTabs = document.querySelectorAll(".tabs[aria-label='Project categories'] .tab");
const languageTabsContainer = document.getElementById("language-tabs");

let activeCategory = "all";
let activeLanguage = "all";

function buildLanguageTabs() {
  const languages = [...new Set(projects.map(p => p.language))].sort();

  languages.forEach(lang => {
    const btn = document.createElement("button");
    btn.className = "tab";
    btn.dataset.lang = lang;
    btn.setAttribute("role", "tab");
    btn.setAttribute("aria-selected", "false");
    btn.textContent = lang;
    languageTabsContainer.appendChild(btn);
  });
}

function updateLanguageTabAvailability() {
  const inCategory = activeCategory === "all"
    ? projects
    : projects.filter(p => p.category === activeCategory);
  const availableLanguages = new Set(inCategory.map(p => p.language));

  languageTabsContainer.querySelectorAll(".tab").forEach(tab => {
    const lang = tab.dataset.lang;
    const disabled = lang !== "all" && !availableLanguages.has(lang);
    tab.disabled = disabled;
    tab.classList.toggle("tab-disabled", disabled);
  });
}

function renderProjects() {
  grid.innerHTML = "";

  const list = projects.filter(p => {
    const matchesCategory = activeCategory === "all" || p.category === activeCategory;
    const matchesLanguage = activeLanguage === "all" || p.language === activeLanguage;
    return matchesCategory && matchesLanguage;
  });

  if (list.length === 0) {
    const empty = document.createElement("p");
    empty.className = "empty-msg";
    empty.textContent = "No projects match this filter combination yet.";
    grid.appendChild(empty);
    return;
  }

  list.forEach(p => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <div class="card-top">
        <h3>${p.name}</h3>
      </div>
      <p>${p.description}${p.related ? ` ${p.related.text} <a href="${p.related.url}" target="_blank" rel="noopener">${p.related.name}</a>.` : ""}</p>
      <div class="card-meta">
        <span class="tag">${categoryLabels[p.category]}</span>
        <span class="lang">${p.language}</span>
      </div>
      <div class="card-links">
        <a class="card-link" href="${p.url}" target="_blank" rel="noopener">View on GitHub &rarr;</a>
        <button class="demo-btn" ${p.video ? "" : "disabled"}>
          ${p.video ? "▶ Watch demo" : "Demo coming soon"}
        </button>
      </div>
    `;
    if (p.video) {
      card.querySelector(".demo-btn").addEventListener("click", () => openVideoModal(p));
    }
    grid.appendChild(card);
  });
}

// Video modal
const videoModal = document.getElementById("video-modal");
const videoModalBackdrop = document.getElementById("video-modal-backdrop");
const videoModalClose = document.getElementById("video-modal-close");
const videoModalPlayer = document.getElementById("video-modal-player");
const videoModalTitle = document.getElementById("video-modal-title");

function toEmbedUrl(url) {
  const ytMatch = url.match(/(?:youtu\.be\/|youtube\.com\/watch\?v=)([\w-]+)/);
  if (ytMatch) return `https://www.youtube-nocookie.com/embed/${ytMatch[1]}`;
  return null;
}

function openVideoModal(project) {
  videoModalTitle.textContent = project.name;
  const embedUrl = toEmbedUrl(project.video);

  videoModalPlayer.innerHTML = embedUrl
    ? `<iframe src="${embedUrl}" allow="autoplay; encrypted-media" allowfullscreen></iframe>`
    : `<video src="${project.video}" controls autoplay></video>`;

  videoModal.classList.add("open");
  videoModal.setAttribute("aria-hidden", "false");
}

function closeVideoModal() {
  videoModal.classList.remove("open");
  videoModal.setAttribute("aria-hidden", "true");
  videoModalPlayer.innerHTML = "";
}

videoModalBackdrop.addEventListener("click", closeVideoModal);
videoModalClose.addEventListener("click", closeVideoModal);
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeVideoModal();
});

categoryTabs.forEach(tab => {
  tab.addEventListener("click", () => {
    categoryTabs.forEach(t => {
      t.classList.remove("active");
      t.setAttribute("aria-selected", "false");
    });
    tab.classList.add("active");
    tab.setAttribute("aria-selected", "true");
    activeCategory = tab.dataset.filter;

    activeLanguage = "all";
    languageTabsContainer.querySelectorAll(".tab").forEach(t => {
      t.classList.toggle("active", t.dataset.lang === "all");
      t.setAttribute("aria-selected", t.dataset.lang === "all" ? "true" : "false");
    });

    updateLanguageTabAvailability();
    renderProjects();
  });
});

languageTabsContainer.addEventListener("click", (e) => {
  const tab = e.target.closest(".tab");
  if (!tab || tab.disabled) return;

  languageTabsContainer.querySelectorAll(".tab").forEach(t => {
    t.classList.remove("active");
    t.setAttribute("aria-selected", "false");
  });
  tab.classList.add("active");
  tab.setAttribute("aria-selected", "true");
  activeLanguage = tab.dataset.lang;
  renderProjects();
});

buildLanguageTabs();
updateLanguageTabAvailability();
renderProjects();

// Email copy-to-clipboard
function copyToClipboard(text) {
  const fallback = () => {
    const temp = document.createElement("textarea");
    temp.value = text;
    temp.style.position = "fixed";
    temp.style.opacity = "0";
    document.body.appendChild(temp);
    temp.select();
    document.execCommand("copy");
    document.body.removeChild(temp);
  };

  if (!navigator.clipboard) {
    fallback();
    return;
  }

  // Some browser/automation contexts leave navigator.clipboard.writeText()
  // permanently pending instead of resolving or rejecting, so race it
  // against a short timeout and fall back to execCommand if it stalls.
  let settled = false;
  const timeout = setTimeout(() => {
    if (!settled) {
      settled = true;
      fallback();
    }
  }, 300);

  navigator.clipboard.writeText(text).then(() => {
    if (!settled) {
      settled = true;
      clearTimeout(timeout);
    }
  }).catch(() => {
    if (!settled) {
      settled = true;
      clearTimeout(timeout);
      fallback();
    }
  });
}

document.querySelectorAll(".email-copy-btn").forEach(btn => {
  const originalText = btn.textContent;
  btn.addEventListener("click", () => {
    copyToClipboard(btn.dataset.email);
    btn.textContent = "Copied!";
    setTimeout(() => { btn.textContent = originalText; }, 1500);
  });
});
