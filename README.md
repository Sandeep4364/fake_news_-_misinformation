# Fake News & Misinformation Detector

A comprehensive web application powered by OpenAI APIs to detect misinformation, analyze bias, and provide credibility scores for text, audio, and video content.

## Features

- **Real-time Text Analysis**: GPT-4 powered content analysis for credibility scoring
- **Media Transcription**: Whisper API integration for audio/video transcription
- **AI-Generated Infographics**: DALL-E generated visual explanations
- **Bias Detection**: Advanced bias level assessment
- **Multi-format Support**: Text, audio, and video content analysis
- **Professional Dashboard**: Comprehensive results visualization
- **Responsive Design**: Modern, mobile-friendly interface

## OpenAI API Integration

### GPT-4 / GPT-3.5
- Content summarization and analysis
- Bias detection and classification
- Credibility scoring with detailed explanations
- Fake news classification (credible/misleading/fake)

### Whisper API
- High-accuracy audio/video transcription
- Multi-language support
- Real-time processing

### DALL-E 3
- AI-generated infographics explaining analysis results
- Visual representation of credibility factors
- Professional-quality explanatory images

## Setup Instructions

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd fake-news-detector
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure OpenAI API**
   - Copy `.env.example` to `.env`
   - Add your OpenAI API key:
     ```
     VITE_OPENAI_API_KEY=your_openai_api_key_here
     VITE_OPENAI_ORG_ID=your_org_id_here (optional)
     ```

4. **Start the development server**
   ```bash
   npm run dev
   ```

## Usage

### Text Analysis
1. Navigate to the "Text Analysis" tab
2. Paste content or enter a URL
3. Click "Analyze with AI" for GPT-4 powered analysis
4. View credibility score, bias level, and detailed explanations

### Media Analysis
1. Go to "Media Analysis" tab
2. Upload audio or video files
3. Whisper API transcribes the content
4. GPT-4 analyzes the transcribed text
5. DALL-E generates explanatory infographics

### Dashboard
- View all analysis results
- Compare credibility scores
- Access detailed breakdowns
- Export results for reporting

## Technical Architecture

### Frontend
- **React 18** with TypeScript
- **Tailwind CSS** for styling
- **Lucide React** for icons
- **Vite** for build tooling

### AI Integration
- **OpenAI SDK** for API communication
- **GPT-4** for content analysis
- **Whisper-1** for transcription
- **DALL-E 3** for infographic generation

### Key Components
- `OpenAIService`: Centralized API integration
- `TextAnalyzer`: Text content analysis interface
- `MediaAnalyzer`: Audio/video upload and processing
- `ResultsDisplay`: Comprehensive results visualization
- `CredibilityScore`: Interactive scoring component

## API Usage Examples

### Content Analysis
```typescript
const analysis = await OpenAIService.analyzeContent(content);
// Returns: credibilityScore, classification, biasLevel, explanation
```

### Media Transcription
```typescript
const transcript = await OpenAIService.transcribeMedia(audioFile);
// Returns: Accurate text transcription
```

### Infographic Generation
```typescript
const imageUrl = await OpenAIService.generateInfographic(analysis, content);
// Returns: DALL-E generated infographic URL
```

## Production Considerations

### Security
- Move API calls to backend server
- Implement rate limiting
- Add user authentication
- Secure API key storage

### Scalability
- Implement caching for repeated analyses
- Add database for result storage
- Optimize API usage costs
- Add batch processing capabilities

### Browser Extension
- Manifest V3 compatibility
- Content script injection
- Real-time page analysis
- Cross-platform support

## Contributing

1. Fork the repository
2. Create a feature branch
3. Implement changes with tests
4. Submit a pull request

## License

MIT License - see LICENSE file for details

## Support

For issues and questions:
- Check the GitHub Issues page
- Review OpenAI API documentation
- Contact the development team

---

**Note**: This application requires valid OpenAI API credentials. Ensure you have sufficient API credits for GPT-4, Whisper, and DALL-E usage.
# fake_news_-_misinformation
