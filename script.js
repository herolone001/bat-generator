// Chave da API do SerpAPI para Google Images
const SERPAPI_KEY =
  "bfada47c24c509e32e5a4cc2e6edd267cba0878c0264c45e8b038c3fc98812bb";

// Array com apenas a API do Google Images via SerpAPI para morcegos
const imageAPIs = [
  {
    name: "Google Images API - Bat",
    getUrl: () =>
      `https://api.allorigins.win/get?url=${encodeURIComponent(
        `https://serpapi.com/search.json?q=Morcego&engine=google_images&ijn=${Math.floor(
          Math.random() * 3
        )}&api_key=${SERPAPI_KEY}`
      )}`,
    isAPI: true,
    type: "google",
  },
];

// Função para buscar imagem de morcego da API do Google Images via SerpAPI
async function fetchRandomBatImage() {
  // Verifica se tem chave da API
  if (!SERPAPI_KEY || SERPAPI_KEY === "") {
    console.log(
      "⚠️ Chave da API do SerpAPI não configurada, usando placeholder"
    );
    const batEmojis = ["🦇", "🌙🦇", "🦇🌟", "🌃🦇", "🦇💫"];
    const randomEmoji = batEmojis[Math.floor(Math.random() * batEmojis.length)];
    return `https://via.placeholder.com/300x300/2a2a2e/ffffff?text=${randomEmoji}+Configure+API+SerpAPI`;
  }

  try {
    const currentAPI = imageAPIs[0]; // Só temos uma API agora
    const apiUrl = currentAPI.getUrl();

    console.log(`🔍 Buscando imagem de morcego no Google Images...`);

    const response = await fetch(apiUrl);

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    const data = await response.json();

    // Como estamos usando AllOrigins, os dados estão em data.contents
    const serpApiData = JSON.parse(data.contents);

    // Extrai URL da imagem da resposta do Google Images via SerpAPI
    const images = serpApiData.images_results;
    if (!images || images.length === 0) {
      throw new Error("Nenhuma imagem encontrada na resposta");
    }

    // Seleciona uma imagem aleatória da lista de resultados
    const randomIndex = Math.floor(Math.random() * images.length);
    const image = images[randomIndex];
    const finalImageUrl = image.thumbnail;

    if (!finalImageUrl) {
      throw new Error("Nenhuma URL de imagem encontrada na resposta");
    }

    console.log(`✅ Imagem de morcego encontrada no Google Images!`);
    console.log(`📸 Posição: ${image.position || "N/A"}`);
    console.log(`📸 Fonte: ${image.source || "Desconhecida"}`);
    console.log(`📸 Título: ${image.title || "Sem título"}`);
    return finalImageUrl;
  } catch (error) {
    console.log(`❌ Erro ao buscar imagem:`, error.message);

    // Fallback para placeholder em caso de erro
    const errorEmojis = ["🦇💀", "🌙🦇", "🦇⚡", "🌃🦇", "🦇🔥"];
    const randomEmoji =
      errorEmojis[Math.floor(Math.random() * errorEmojis.length)];
    return `https://via.placeholder.com/300x300/1a1a2e/ffffff?text=${randomEmoji}+Erro+Google+${Math.floor(
      Math.random() * 100
    )}`;
  }
}

// Sons de morcego (usando Web Audio API para gerar sons)
let audioContext;
let isAudioInitialized = false;

// Elementos do DOM
const generateBtn = document.getElementById("generateBtn");
const batImage = document.getElementById("batImage");
const placeholder = document.getElementById("placeholder");
const imageContainer = document.getElementById("imageContainer");

// Inicializar áudio
function initAudio() {
  try {
    audioContext = new (window.AudioContext || window.webkitAudioContext)();
    isAudioInitialized = true;
  } catch (error) {
    console.log("Áudio não disponível:", error);
    isAudioInitialized = false;
  }
}

// Gerar som de morcego
function playBatSound() {
  if (!isAudioInitialized) return;

  try {
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);

    // Configurar som agudo como ultrassom de morcego
    oscillator.frequency.setValueAtTime(800, audioContext.currentTime);
    oscillator.frequency.exponentialRampToValueAtTime(
      400,
      audioContext.currentTime + 0.1
    );
    oscillator.frequency.exponentialRampToValueAtTime(
      600,
      audioContext.currentTime + 0.2
    );

    gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(
      0.01,
      audioContext.currentTime + 0.3
    );

    oscillator.type = "sine";
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.3);
  } catch (error) {
    console.log("Erro ao reproduzir som:", error);
  }
}

// Gerar morcego aleatório
async function generateRandomBat() {
  // Tocar som
  playBatSound();

  // Adicionar efeito de loading
  generateBtn.style.transform = "scale(0.95)";
  generateBtn.innerHTML =
    '<span class="btn-text">Gerando...</span><span class="btn-icon">🔄</span>';

  try {
    // Buscar imagem da API
    const selectedImage = await fetchRandomBatImage();

    // Simular um pequeno delay para melhor UX
    setTimeout(() => {
      // Esconder placeholder e mostrar imagem
      placeholder.style.display = "none";
      batImage.src = selectedImage;
      batImage.style.display = "block";

      // Adicionar efeito visual ao container
      imageContainer.style.animation = "none";
      imageContainer.offsetHeight; // Trigger reflow
      imageContainer.style.animation = "fadeIn 0.5s ease";

      // Restaurar botão
      generateBtn.style.transform = "scale(1)";
      generateBtn.innerHTML =
        '<span class="btn-text">Gerar Morcego</span><span class="btn-icon">🦇</span>';

      // Adicionar partículas visuais
      createParticles();
    }, 500);
  } catch (error) {
    console.log("Erro ao gerar morcego:", error);

    // Em caso de erro, usar placeholder de morcego como última opção
    setTimeout(() => {
      const batTexts = ["🦇+Erro+Morcego", "🦇+Bat+Error", "🦇+Falha"];
      const randomText = batTexts[Math.floor(Math.random() * batTexts.length)];
      const placeholderImage = `https://via.placeholder.com/300x300/1a1a2e/ffffff?text=${randomText}+${Math.floor(
        Math.random() * 100
      )}`;

      placeholder.style.display = "none";
      batImage.src = placeholderImage;
      batImage.style.display = "block";

      generateBtn.style.transform = "scale(1)";
      generateBtn.innerHTML =
        '<span class="btn-text">Gerar Morcego</span><span class="btn-icon">🦇</span>';

      createParticles();
    }, 500);
  }
}

// Criar efeito de partículas
function createParticles() {
  for (let i = 0; i < 5; i++) {
    setTimeout(() => {
      const particle = document.createElement("div");
      particle.innerHTML = "🦇";
      particle.style.position = "absolute";
      particle.style.fontSize = "20px";
      particle.style.color = "#667eea";
      particle.style.pointerEvents = "none";
      particle.style.zIndex = "1000";

      const rect = imageContainer.getBoundingClientRect();
      particle.style.left = rect.left + Math.random() * rect.width + "px";
      particle.style.top = rect.top + Math.random() * rect.height + "px";

      document.body.appendChild(particle);

      // Animar partícula
      particle.animate(
        [
          { transform: "translateY(0px) scale(1)", opacity: 1 },
          { transform: "translateY(-50px) scale(0.5)", opacity: 0 },
        ],
        {
          duration: 1000,
          easing: "ease-out",
        }
      ).onfinish = () => {
        document.body.removeChild(particle);
      };
    }, i * 100);
  }
}

// Event listeners
generateBtn.addEventListener("click", generateRandomBat);

// Inicializar áudio quando o usuário interagir pela primeira vez
document.addEventListener(
  "click",
  () => {
    if (!isAudioInitialized) {
      initAudio();
    }
  },
  { once: true }
);

// Efeitos de hover no botão
generateBtn.addEventListener("mouseenter", () => {
  generateBtn.style.transform = "translateY(-3px) scale(1.02)";
});

generateBtn.addEventListener("mouseleave", () => {
  generateBtn.style.transform = "translateY(0px) scale(1)";
});

// Pré-carregar algumas imagens para melhor performance
function preloadImages() {
  // Pré-carrega 3 imagens aleatórias de APIs diferentes
  for (let i = 0; i < 3; i++) {
    const randomAPI = imageAPIs[Math.floor(Math.random() * imageAPIs.length)];
    const img = new Image();
    img.src = randomAPI.getUrl();
    console.log(`🔄 Pré-carregando imagem da API: ${randomAPI.name}`);
  }
}

// Animação inicial da página
window.addEventListener("load", () => {
  document.body.style.opacity = "0";
  document.body.style.transition = "opacity 1s ease";
  setTimeout(() => {
    document.body.style.opacity = "1";
    // Pré-carregar imagens após a animação inicial
    preloadImages();
  }, 100);
});

// Easter egg: clique duplo na imagem para efeito especial
batImage.addEventListener("dblclick", () => {
  if (batImage.style.display !== "none") {
    // Efeito de rotação
    batImage.style.transform = "rotate(360deg) scale(1.2)";
    batImage.style.transition = "transform 1s ease";

    // Criar múltiplas partículas
    for (let i = 0; i < 10; i++) {
      setTimeout(() => createParticles(), i * 50);
    }

    setTimeout(() => {
      batImage.style.transform = "rotate(0deg) scale(1)";
    }, 1000);

    // Som especial
    if (isAudioInitialized) {
      for (let i = 0; i < 3; i++) {
        setTimeout(() => playBatSound(), i * 200);
      }
    }
  }
});
