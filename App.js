// App.js
import React, { useState } from 'react';
import './App.css';

import FarmerLanguagePicker from './components/FarmerLanguagePicker';
import VoiceQueryAssistant from './components/VoiceQueryAssistant';
import CropQuestionInput from './components/CropQuestionInput';
import CropImageUploader from './components/CropImageUploader';
import AIAdviceDisplay from './components/AIAdviceDisplay';

import { KisanProvider } from './context/KisanContext'; // ✅ import the context provider

function App() {
  const [selectedLanguage, setSelectedLanguage] = useState('English');
  const [aiResponse, setAiResponse] = useState('');

  return (
    <KisanProvider>
      <div className="App">
        <h2>Project Kisan: AI Farming Assistant</h2>

        <FarmerLanguagePicker onSelectLanguage={setSelectedLanguage} />
        <VoiceQueryAssistant />
        <CropQuestionInput
          selectedLanguage={selectedLanguage}
          onResponse={setAiResponse}
        />
        <CropImageUploader />
        <AIAdviceDisplay response={aiResponse} />
      </div>
    </KisanProvider>
  );
}

export default App;
