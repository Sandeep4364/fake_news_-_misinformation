import OpenAI from 'openai';

// Initialize OpenAI client
const openai = new OpenAI({
  apiKey: import.meta.env.VITE_OPENAI_API_KEY || 'dummy-key-for-development',
  ...(import.meta.env.VITE_OPENAI_ORG_ID && import.meta.env.VITE_OPENAI_ORG_ID !== 'your_org_id_here' && { organization: import.meta.env.VITE_OPENAI_ORG_ID }),
  dangerouslyAllowBrowser: true // Note: In production, API calls should go through your backend
});

// Check if API key is properly configured
const isApiKeyConfigured = () => {
  const apiKey = import.meta.env.VITE_OPENAI_API_KEY;
  return apiKey && 
         apiKey.length > 20 &&
         apiKey.startsWith('sk-') &&
         apiKey !== 'your_openai_api_key_here' &&
         apiKey !== 'sk-proj-example-key-replace-with-your-actual-openai-api-key-here' &&
         apiKey !== 'dummy-key-for-development';
};

export interface AnalysisResponse {
  credibilityScore: number;
  classification: 'credible' | 'misleading' | 'fake';
  biasLevel: 'low' | 'moderate' | 'high';
  explanation: string;
  keyPoints: string[];
  sources: string[];
}

export class OpenAIService {
  // Analyze text content using GPT-4
  static async analyzeContent(content: string): Promise<AnalysisResponse> {
    if (!isApiKeyConfigured()) {
      throw new Error('OpenAI API key is not properly configured. Please check your .env file and ensure you have a valid OpenAI API key.');
    }

    try {
      const prompt = `
You are an expert fact-checker and misinformation analyst. Analyze the following content for credibility, bias, and potential misinformation.

Content to analyze:
${content}

Please provide a comprehensive analysis in the following JSON format:
{
  "credibilityScore": <number between 0-100>,
  "classification": "<credible|misleading|fake>",
  "biasLevel": "<low|moderate|high>",
  "explanation": "<detailed explanation of your analysis>",
  "keyPoints": ["<key point 1>", "<key point 2>", "<key point 3>"],
  "sources": ["<suggested fact-check source 1>", "<suggested fact-check source 2>"]
}

Consider these factors:
1. Source credibility and attribution
2. Emotional language and sensationalism
3. Factual accuracy and verifiability
4. Logical consistency
5. Potential bias indicators
6. Missing context or cherry-picked data

Provide specific reasoning for your credibility score and classification.
`;

      const response = await openai.chat.completions.create({
        model: "gpt-3.5-turbo",
        messages: [
          {
            role: "system",
            content: "You are a professional fact-checker and misinformation detection expert. Analyze content for credibility, bias, and misinformation. Always respond with valid JSON format."
          },
          {
            role: "user",
            content: prompt
          }
        ],
        temperature: 0.3,
        max_tokens: 1500,
        response_format: { type: "json_object" }
      });

      const analysisText = response.choices[0]?.message?.content;
      if (!analysisText) {
        throw new Error('No response received from OpenAI GPT-4');
      }

      try {
        // Parse JSON response directly since we're using json_object format
        const analysis = JSON.parse(analysisText);
        
        // Validate required fields
        if (!analysis.credibilityScore || !analysis.classification || !analysis.explanation) {
          throw new Error('Incomplete analysis response from OpenAI');
        }
        
        // Ensure arrays exist
        analysis.keyPoints = analysis.keyPoints || [];
        analysis.sources = analysis.sources || ['Snopes.com', 'FactCheck.org'];
        
        return analysis;
      } catch (parseError) {
        console.error('JSON parsing error:', parseError);
        console.error('Raw response:', analysisText);
        throw new Error('Failed to parse analysis response from OpenAI');
      }
    } catch (error) {
      console.error('OpenAI analysis error:', error);
      
      if (error instanceof Error && error.message.includes('API key')) {
        throw new Error('Invalid OpenAI API key. Please check your API key and billing status.');
      }
      
      if (error instanceof Error && error.message.includes('quota')) {
        throw new Error('OpenAI API quota exceeded. Please check your usage limits.');
      }
      
      if (error instanceof Error && error.message.includes('rate limit')) {
        throw new Error('OpenAI API rate limit exceeded. Please try again in a moment.');
      }
      
      throw new Error(`Analysis failed: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  // Transcribe audio/video using Whisper API
  static async transcribeMedia(file: File): Promise<string> {
    if (!isApiKeyConfigured()) {
      throw new Error('OpenAI API key is not properly configured. Please check your .env file.');
    }

    // Check file size (Whisper has a 25MB limit)
    if (file.size > 25 * 1024 * 1024) {
      throw new Error('File size too large. Please use files smaller than 25MB.');
    }

    try {
      const response = await openai.audio.transcriptions.create({
        file: file,
        model: "whisper-1",
        response_format: "text",
        temperature: 0.2
      });

      if (!response || typeof response !== 'string') {
        throw new Error('Invalid transcription response from Whisper API');
      }

      return response.trim();
    } catch (error) {
      console.error('Whisper transcription error:', error);
      
      if (error instanceof Error && error.message.includes('API key')) {
        throw new Error('Invalid OpenAI API key for Whisper API.');
      }
      
      if (error instanceof Error && error.message.includes('file format')) {
        throw new Error('Unsupported file format. Please use MP3, MP4, WAV, or other common audio/video formats.');
      }
      
      throw new Error(`Transcription failed: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  // Generate infographic using DALL-E
  static async generateInfographic(analysisResult: AnalysisResponse, content: string): Promise<string> {
    if (!isApiKeyConfigured()) {
      console.warn('OpenAI API key not configured, skipping infographic generation');
      return '';
    }

    try {
      const prompt = `Create a clean, professional infographic showing content analysis results:

Classification: ${analysisResult.classification.toUpperCase()}
Credibility Score: ${analysisResult.credibilityScore}%
Bias Level: ${analysisResult.biasLevel}

Key points to visualize:
${analysisResult.keyPoints.map(point => `- ${point}`).join('\n')}

Style: Modern, clean infographic with charts and clear typography. Use color coding: green for credible, orange for misleading, red for fake news. Include visual elements like progress bars, icons, and data visualization.`;

      const response = await openai.images.generate({
        model: "dall-e-3",
        prompt: prompt,
        size: "1024x1024",
        quality: "standard",
        n: 1,
        style: "natural"
      });

      const imageUrl = response.data?.[0]?.url;
      if (!imageUrl) {
        console.warn('No image URL received from DALL-E');
        return '';
      }

      return imageUrl;
    } catch (error) {
      console.error('DALL-E generation error:', error);
      // Don't throw error for infographic generation - it's optional
      console.warn('Infographic generation failed, continuing without it');
      return '';
    }
  }

  // Summarize content using GPT-4
  static async summarizeContent(content: string): Promise<string> {
    if (!isApiKeyConfigured()) {
      throw new Error('OpenAI API key is not configured. Please add your API key to the .env file.');
    }

    try {
      const response = await openai.chat.completions.create({
        model: "gpt-3.5-turbo",
        messages: [
          {
            role: "system",
            content: "You are a professional content summarizer. Create concise, accurate summaries that capture the main points and key claims."
          },
          {
            role: "user",
            content: `Please provide a concise summary of the following content, highlighting the main claims and key points:\n\n${content}`
          }
        ],
        temperature: 0.3,
        max_tokens: 200
      });

      return response.choices[0]?.message?.content || 'Summary not available';
    } catch (error) {
      console.error('Content summarization error:', error);
      return 'Summary not available';
    }
  }
}

export default OpenAIService;