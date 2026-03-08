package com.brandtweet.model;

public class BrandRequest {

    private String brandName;
    private String industry;
    private String campaignObjective;
    private String aboutProducts;
    private String additionalContext;

    public String getBrandName() { return brandName; }
    public void setBrandName(String brandName) { this.brandName = brandName; }

    public String getIndustry() { return industry; }
    public void setIndustry(String industry) { this.industry = industry; }

    public String getCampaignObjective() { return campaignObjective; }
    public void setCampaignObjective(String campaignObjective) { this.campaignObjective = campaignObjective; }

    public String getAboutProducts() { return aboutProducts; }
    public void setAboutProducts(String aboutProducts) { this.aboutProducts = aboutProducts; }

    public String getAdditionalContext() { return additionalContext; }
    public void setAdditionalContext(String additionalContext) { this.additionalContext = additionalContext; }
}
