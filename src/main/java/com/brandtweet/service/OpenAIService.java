package com.brandtweet.service;

import com.brandtweet.model.BrandAnalysis;
import com.brandtweet.model.BrandRequest;
import com.brandtweet.model.Tweet;
import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Service;
import org.springframework.web.reactive.function.client.WebClient;

import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
public class OpenAIService {

    private final WebClient webClient;
    private final ObjectMapper objectMapper;

    @Value("${openai.model:openai/gpt-4o-mini}")
    private String model;

    public OpenAIService(@Value("${openai.api-key}") String apiKey,
                         @Value("${openai.base-url:https://openrouter.ai/api/v1}") String baseUrl) {
        this.webClient = WebClient.builder()
                .baseUrl(baseUrl)
                .defaultHeader("Authorization", "Bearer " + apiKey)
                .defaultHeader("Content-Type", "application/json")
                .build();
        this.objectMapper = new ObjectMapper();
    }

    public BrandAnalysis analyseBrandVoice(BrandRequest req) {
        String prompt = String.format("""
                You are a brand strategist and social media expert.

                Given the following brand information, analyse the brand's voice and communication style.

                Brand Name: %s
                Industry / Category: %s
                Campaign Objective: %s
                About the Brand's Products: %s
                Additional Context / Social Media Style Notes: %s

                Based on this information, produce a JSON object with the following structure:
                {
                  "brand_voice_summary": [
                    "bullet point 1 about the brand tone",
                    "bullet point 2 about the target audience",
                    "bullet point 3 about content themes",
                    "bullet point 4 about communication style"
                  ],
                  "tone": "one or two word tone descriptor e.g. witty, bold, minimal",
                  "target_audience": "short description of target audience",
                  "content_themes": ["theme1", "theme2", "theme3"]
                }

                Be specific and insightful. Infer from real-world knowledge of the brand if it is well-known.
                Return ONLY valid JSON, no markdown fences.""",
                valueOr(req.getBrandName(), "Not specified"),
                valueOr(req.getIndustry(), "Not specified"),
                valueOr(req.getCampaignObjective(), "Not specified"),
                valueOr(req.getAboutProducts(), "Not specified"),
                valueOr(req.getAdditionalContext(), "Not specified"));

        String response = callApi(prompt, 0.7, 600);
        return parseAnalysis(response);
    }

    public List<Tweet> generateTweets(BrandRequest req, BrandAnalysis analysis) {
        String voiceSummary = analysis.getBrandVoiceSummary().stream()
                .map(b -> "• " + b)
                .collect(Collectors.joining("\n"));
        String themes = String.join(", ", analysis.getContentThemes());

        String prompt = String.format("""
                You are a social media copywriter who perfectly mimics brand voices.

                Brand: %s
                Brand Voice Summary:
                %s

                Tone: %s
                Target Audience: %s
                Content Themes: %s
                Campaign Objective: %s

                Generate exactly 10 tweets that this brand would realistically post. Follow these rules:

                1. Each tweet must be under 280 characters.
                2. Mix the following styles across the 10 tweets:
                   - 2-3 engaging / conversational tweets
                   - 2-3 promotional tweets
                   - 2 witty / meme-style tweets
                   - 2-3 informative / value-driven tweets
                3. Use hashtags sparingly (max 2 per tweet), only where natural.
                4. Include emojis where the brand voice calls for it.
                5. Make each tweet feel authentic — as if the brand's actual social media team wrote it.
                6. Vary sentence structure, length, and energy across tweets.

                Return a JSON object with this structure:
                {
                  "tweets": [
                    {"text": "tweet text here", "style": "engaging|promotional|witty|informative"},
                    ...
                  ]
                }

                Return ONLY valid JSON, no markdown fences.""",
                valueOr(req.getBrandName(), "the brand"),
                voiceSummary,
                analysis.getTone(),
                analysis.getTargetAudience(),
                themes,
                valueOr(req.getCampaignObjective(), "engagement"));

        String response = callApi(prompt, 0.9, 1500);
        return parseTweets(response);
    }

    private String callApi(String userMessage, double temperature, int maxTokens) {
        Map<String, Object> body = Map.of(
                "model", model,
                "messages", List.of(Map.of("role", "user", "content", userMessage)),
                "temperature", temperature,
                "max_tokens", maxTokens
        );

        String responseBody = webClient.post()
                .uri("/chat/completions")
                .contentType(MediaType.APPLICATION_JSON)
                .bodyValue(body)
                .retrieve()
                .bodyToMono(String.class)
                .block();

        try {
            JsonNode root = objectMapper.readTree(responseBody);
            return root.path("choices").get(0).path("message").path("content").asText().trim();
        } catch (Exception e) {
            throw new RuntimeException("Failed to parse API response: " + e.getMessage(), e);
        }
    }

    private BrandAnalysis parseAnalysis(String text) {
        text = stripMarkdownFences(text);
        try {
            JsonNode node = objectMapper.readTree(text);
            BrandAnalysis analysis = new BrandAnalysis();
            analysis.setBrandVoiceSummary(
                    objectMapper.convertValue(node.get("brand_voice_summary"), new TypeReference<>() {}));
            analysis.setTone(node.path("tone").asText("neutral"));
            analysis.setTargetAudience(node.path("target_audience").asText("general audience"));
            analysis.setContentThemes(
                    objectMapper.convertValue(node.get("content_themes"), new TypeReference<>() {}));
            return analysis;
        } catch (Exception e) {
            throw new RuntimeException("Failed to parse brand analysis JSON: " + e.getMessage(), e);
        }
    }

    private List<Tweet> parseTweets(String text) {
        text = stripMarkdownFences(text);
        try {
            JsonNode node = objectMapper.readTree(text);
            return objectMapper.convertValue(node.get("tweets"), new TypeReference<>() {});
        } catch (Exception e) {
            throw new RuntimeException("Failed to parse tweets JSON: " + e.getMessage(), e);
        }
    }

    private String stripMarkdownFences(String text) {
        if (text.startsWith("```")) {
            text = text.substring(text.indexOf('\n') + 1);
            if (text.endsWith("```")) {
                text = text.substring(0, text.length() - 3);
            }
        }
        return text.trim();
    }

    private String valueOr(String value, String fallback) {
        return (value != null && !value.isBlank()) ? value : fallback;
    }
}
