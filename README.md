# 🐦 BrandTweet AI

AI-powered on-brand tweet generator built with **Java/Spring Boot** and **OpenAI (GPT-4o-mini via OpenRouter)**. Input your brand details and get 10 tailored tweets across four styles — engaging, promotional, witty, and informative.

### 🔗 [Live Demo](https://brand-tweet-generation-using-ai.onrender.com)

![Java](https://img.shields.io/badge/Java-17-orange?logo=openjdk)
![Spring Boot](https://img.shields.io/badge/Spring%20Boot-3.2.5-brightgreen?logo=springboot)
![Deployed on Render](https://img.shields.io/badge/Deployed%20on-Render-blueviolet?logo=render)

---

## ✨ Features

- **AI-Powered Tweet Generation** — Uses GPT-4o-mini to analyze your brand voice and generate tailored tweets
- **Two-Step AI Pipeline** — Brand voice analysis → tweet generation for higher quality output
- **4 Tweet Styles** — Engaging, promotional, witty, and informative — each color-coded
- **Dark/Light Theme** — Toggle between themes with localStorage persistence
- **Professional UI** — Floating social icons, glass-morphism effects, shimmer animations, responsive design
- **One-Click Copy** — Copy any generated tweet to clipboard instantly

---

## 🛠️ Tech Stack

| Layer       | Technology                        |
|-------------|-----------------------------------|
| Backend     | Java 17, Spring Boot 3.2.5        |
| HTTP Client | Spring WebFlux (WebClient)        |
| AI Provider | OpenRouter API (GPT-4o-mini)      |
| Frontend    | HTML, CSS, JavaScript             |

| Build Tool  | Maven (with Maven Wrapper)        |

---

## 📁 Project Structure

```
src/
├── main/java/com/brandtweet/
│   ├── BrandTweetApplication.java          # Spring Boot entry point
│   ├── controller/
│   │   └── TweetController.java            # REST endpoints
│   ├── model/
│   │   ├── BrandRequest.java               # Input DTO
│   │   ├── BrandAnalysis.java              # Voice analysis DTO
│   │   ├── Tweet.java                      # Tweet DTO
│   │   └── GenerateResponse.java           # Response DTO
│   └── service/
│       └── OpenAIService.java              # OpenRouter API integration
│
└── main/resources/
    ├── application.properties              # App configuration
    ├── templates/
    │   ├── landing.html                    # Landing page
    │   └── index.html                      # App interface
    └── static/
        ├── css/
        │   ├── landing.css                 # Landing page styles
        │   └── app.css                     # App page styles
        └── js/
            ├── landing.js                  # Landing page scripts
            └── app.js                      # App page scripts
```

---

## 🚀 Getting Started

### Prerequisites

- **Java 17+** installed
- **OpenRouter API key** ([get one here](https://openrouter.ai/keys))

### Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/brandtweet-ai.git
   cd brandtweet-ai
   ```

2. **Set your API key** as an environment variable

   **Linux/macOS:**
   ```bash
   export OPENAI_API_KEY=your-api-key-here
   ```

   **Windows (PowerShell):**
   ```powershell
   $env:OPENAI_API_KEY = "your-api-key-here"
   ```

3. **Run the application**

   **Linux/macOS:**
   ```bash
   ./mvnw spring-boot:run
   ```

   **Windows:**
   ```powershell
   .\mvnw.cmd spring-boot:run
   ```

4. **Open** [http://localhost:5000](http://localhost:5000) in your browser

---

## 🔗 API Endpoints

| Method | Route       | Description                          |
|--------|-------------|--------------------------------------|
| GET    | `/`         | Landing page                         |
| GET    | `/app`      | Tweet generator interface            |
| POST   | `/generate` | Generate tweets from brand details   |

---

## 🌐 Deployment

This project is deployed on **[Render](https://render.com)** using Docker.

🔗 **Live Demo:** [https://brand-tweet-generation-using-ai.onrender.com](https://brand-tweet-generation-using-ai.onrender.com)

> **Note:** The app runs on Render's free tier, so it may take ~50 seconds to wake up on the first visit after inactivity.

---

## 📝 License

This project is open source and available under the [MIT License](LICENSE).
