package com.brandtweet.model;

import java.util.List;

public class BrandAnalysis {

    private List<String> brandVoiceSummary;
    private String tone;
    private String targetAudience;
    private List<String> contentThemes;

    public List<String> getBrandVoiceSummary() { return brandVoiceSummary; }
    public void setBrandVoiceSummary(List<String> brandVoiceSummary) { this.brandVoiceSummary = brandVoiceSummary; }

    public String getTone() { return tone; }
    public void setTone(String tone) { this.tone = tone; }

    public String getTargetAudience() { return targetAudience; }
    public void setTargetAudience(String targetAudience) { this.targetAudience = targetAudience; }

    public List<String> getContentThemes() { return contentThemes; }
    public void setContentThemes(List<String> contentThemes) { this.contentThemes = contentThemes; }
}
