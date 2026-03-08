package com.brandtweet.controller;

import com.brandtweet.model.*;
import com.brandtweet.service.OpenAIService;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.*;

import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

@Controller
public class TweetController {

    private final OpenAIService openAIService;

    public TweetController(OpenAIService openAIService) {
        this.openAIService = openAIService;
    }

    @GetMapping("/")
    public String landing() {
        return "landing";
    }

    @GetMapping("/app")
    public String app() {
        return "index";
    }

    @PostMapping("/generate")
    @ResponseBody
    public ResponseEntity<?> generate(@RequestBody BrandRequest request) {
        if (request.getCampaignObjective() == null || request.getCampaignObjective().isBlank()) {
            return ResponseEntity.badRequest()
                    .body(Map.of("error", "Campaign objective is required."));
        }

        try {
            // Step 1: Analyse brand voice
            BrandAnalysis analysis = openAIService.analyseBrandVoice(request);

            // Step 2: Generate tweets
            List<Tweet> tweets = openAIService.generateTweets(request, analysis);

            // Build response matching the frontend's expected JSON shape
            Map<String, Object> brandVoice = new LinkedHashMap<>();
            brandVoice.put("brand_voice_summary", analysis.getBrandVoiceSummary());
            brandVoice.put("tone", analysis.getTone());
            brandVoice.put("target_audience", analysis.getTargetAudience());
            brandVoice.put("content_themes", analysis.getContentThemes());

            return ResponseEntity.ok(new GenerateResponse(brandVoice, tweets));
        } catch (Exception e) {
            return ResponseEntity.internalServerError()
                    .body(Map.of("error", e.getMessage()));
        }
    }
}
