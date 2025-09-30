// Chatbot Functionality
const chatbotIcon = document.getElementById('chatbotIcon');
const chatbotContainer = document.getElementById('chatbotContainer');
const chatbotClose = document.getElementById('chatbotClose');
const chatbotMessages = document.getElementById('chatbotMessages');
const chatbotInput = document.getElementById('chatbotInput');
const chatbotSend = document.getElementById('chatbotSend');

if (chatbotIcon) {
  chatbotIcon.addEventListener('click', () => {
    chatbotContainer.style.display = 'flex';
  });
}
if (chatbotClose) {
  chatbotClose.addEventListener('click', () => {
    chatbotContainer.style.display = 'none';
  });
}
if (chatbotSend) {
  chatbotSend.addEventListener('click', sendMessage);
}
if (chatbotInput) {
  chatbotInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
      sendMessage();
    }
  });
}

function displayUserMessage(message) {
  const div = document.createElement('div');
  div.className = 'user-msg';
  div.textContent = message;
  chatbotMessages.appendChild(div);
  chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
}

function displayBotMessage(message) {
  const div = document.createElement('div');
  div.className = 'bot-msg';
  div.textContent = message;
  chatbotMessages.appendChild(div);
  chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
}

async function sendMessage() {
  const userMsg = chatbotInput.value.trim();
  if (!userMsg) return;
  displayUserMessage(userMsg);
  chatbotInput.value = '';

  try {
    const response = await fetch('/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: userMsg }),
    });
    const data = await response.json();
    displayBotMessage(data.reply);
  } catch (err) {
    displayBotMessage("Error connecting to the server.");
  }
}

// Toggle extra info in issue cards
function toggleInfo(card) {
  const moreInfo = card.querySelector('.more-info');
  if (moreInfo) {
    moreInfo.style.display = (moreInfo.style.display === 'none' || moreInfo.style.display === '') ? 'block' : 'none';
  }
}

// Initialize Charts on the Stats page
document.addEventListener('DOMContentLoaded', () => {
  // Bar Chart: India's Rare Earth Import Dependency
  const barCanvas = document.getElementById('barChart');
  if (barCanvas) {
    const barCtx = barCanvas.getContext('2d');
    new Chart(barCtx, {
      type: 'bar',
      data: {
        labels: ['2018', '2019', '2020', '2021', '2022', '2023'],
        datasets: [{
          label: 'Import Dependency (%)',
          data: [92, 91, 90, 89, 88, 87],
          backgroundColor: 'rgba(33, 150, 243, 0.7)',
          borderColor: 'rgba(33, 150, 243, 1)',
          borderWidth: 1
        }]
      },
      options: {
        scales: { y: { beginAtZero: true, max: 100 } },
        plugins: { legend: { display: false } }
      }
    });
  }

  // Pie Chart: Global Rare Earth Production Share (2023)
  const pieCanvas = document.getElementById('pieChart');
  if (pieCanvas) {
    const pieCtx = pieCanvas.getContext('2d');
    new Chart(pieCtx, {
      type: 'pie',
      data: {
        labels: ['China', 'USA', 'Australia', 'Myanmar', 'India', 'Others'],
        datasets: [{
          data: [63, 13, 8, 7, 3, 6],
          backgroundColor: [
            'rgba(33, 150, 243, 0.7)',
            'rgba(3, 169, 244, 0.7)',
            'rgba(0, 188, 212, 0.7)',
            'rgba(0, 150, 136, 0.7)',
            'rgba(255, 193, 7, 0.7)',
            'rgba(233, 30, 99, 0.7)'
          ],
          borderWidth: 1
        }]
      },
      options: {
        plugins: { legend: { position: 'bottom' } }
      }
    });
  }

  // Line Chart: India's Rare Earth Demand Growth (2018-2023)
  const lineCanvas = document.getElementById('lineChart');
  if (lineCanvas) {
    const lineCtx = lineCanvas.getContext('2d');
    new Chart(lineCtx, {
      type: 'line',
      data: {
        labels: ['2018', '2019', '2020', '2021', '2022', '2023'],
        datasets: [{
          label: 'Demand (tons)',
          data: [3500, 3700, 4000, 4300, 4700, 5200],
          fill: false,
          borderColor: 'rgba(33, 150, 243, 1)',
          tension: 0.1
        }]
      },
      options: { scales: { y: { beginAtZero: true } } }
    });
  }

  // Radar Chart: Rare Earth Applications in India (%)
  const radarCanvas = document.getElementById('radarChart');
  if (radarCanvas) {
    const radarCtx = radarCanvas.getContext('2d');
    new Chart(radarCtx, {
      type: 'radar',
      data: {
        labels: ['Magnets', 'Batteries', 'Catalysts', 'Glass', 'Electronics', 'Others'],
        datasets: [{
          label: 'Application Share (%)',
          data: [40, 15, 12, 10, 18, 5],
          backgroundColor: 'rgba(33, 150, 243, 0.2)',
          borderColor: 'rgba(33, 150, 243, 1)',
          borderWidth: 1
        }]
      },
      options: { scales: { r: { beginAtZero: true, max: 100 } } }
    });
  }
});

document.addEventListener('DOMContentLoaded', function() {
    // Dark Mode Toggle
    const darkToggle = document.getElementById('dark-mode-toggle');
    if (darkToggle) {
        // Check and apply saved preference
        if (localStorage.getItem('darkMode') === 'enabled') {
            document.body.classList.add('dark-mode');
        }
        
        // Add click listener
        darkToggle.addEventListener('click', () => {
            document.body.classList.toggle('dark-mode');
            localStorage.setItem('darkMode', 
                document.body.classList.contains('dark-mode') ? 'enabled' : 'disabled'
            );
        });
    }
    
    // Image refresh functionality (if needed)
    const refreshImagesBtn = document.getElementById('refreshImagesBtn');
    if (refreshImagesBtn) {
        refreshImagesBtn.addEventListener('click', function() {
            const timestamp = Date.now();
            const images = document.querySelectorAll('img[data-random="true"]');
            images.forEach(img => {
                const width = img.getAttribute('data-width') || '400';
                const height = img.getAttribute('data-height') || '200';
                img.src = `https://picsum.photos/${width}/${height}?random=${timestamp}`;
            });
        });
    }

    // Chatbot functionality
    const chatbotIcon = document.getElementById('chatbotIcon');
    const chatbotContainer = document.getElementById('chatbotContainer');
    const chatbotClose = document.getElementById('chatbotClose');
    const chatbotMessages = document.getElementById('chatbotMessages');
    const chatbotInput = document.getElementById('chatbotInput');
    const chatbotSend = document.getElementById('chatbotSend');

    if (chatbotIcon) {
        chatbotIcon.addEventListener('click', () => {
            chatbotContainer.style.display = 'flex';
        });
    }

    if (chatbotClose) {
        chatbotClose.addEventListener('click', () => {
            chatbotContainer.style.display = 'none';
        });
    }

    function addMessage(message, isUser = false) {
        const div = document.createElement('div');
        div.className = isUser ? 'user-msg' : 'bot-msg';
        div.textContent = message;
        chatbotMessages.appendChild(div);
        chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
    }

    if (chatbotSend && chatbotInput) {
        chatbotSend.addEventListener('click', sendMessage);
        chatbotInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') sendMessage();
        });
    }

    function sendMessage() {
        const message = chatbotInput.value.trim();
        if (!message) return;

        addMessage(message, true);
        chatbotInput.value = '';

        // Send to server and get response
        fetch('/chat', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ message: message })
        })
        .then(response => response.json())
        .then(data => {
            addMessage(data.reply);
        })
        .catch(() => {
            addMessage("Sorry, I'm having trouble connecting to the server.");
        });
    }
});
