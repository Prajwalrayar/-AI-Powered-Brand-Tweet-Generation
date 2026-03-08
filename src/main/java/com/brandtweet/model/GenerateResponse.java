package com.brandtweet.model;

import java.util.List;
import java.util.Map;

public class GenerateResponse {

    private Map<String, Object> brandVoice;
    private List<Tweet> tweets;

    public GenerateResponse(Map<String, Object> brandVoice, List<Tweet> tweets) {
        this.brandVoice = brandVoice;
        this.tweets = tweets;
    }

    public Map<String, Object> getBrandVoice() { return brandVoice; }
    public void setBrandVoice(Map<String, Object> brandVoice) { this.brandVoice = brandVoice; }

    public List<Tweet> getTweets() { return tweets; }
    public void setTweets(List<Tweet> tweets) { this.tweets = tweets; }
}
