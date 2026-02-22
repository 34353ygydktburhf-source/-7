class LocalStorageManager {
  constructor() {
    this.storage = window.localStorage;
  }
  
  // Save student progress
  saveStudentProgress(studentData) {
    const data = {
      completedLessons: studentData.completedLessons,
      gameScores: studentData.gameScores,
      earnedBadges: studentData.earnedBadges,
      lastPlayed: new Date().toISOString()
    };
    
    this.storage.setItem('studentProgress', JSON.stringify(data));
  }
  
  // Get student progress
  getStudentProgress() {
    const data = this.storage.getItem('studentProgress');
    return data ? JSON.parse(data) : {
      completedLessons: [],
      gameScores: {},
      earnedBadges: [],
      lastPlayed: null
    };
  }
  
  // Save audio settings
  saveAudioSettings(settings) {
    this.storage.setItem('audioSettings', JSON.stringify(settings));
  }
  
  // Get settings
  getAudioSettings() {
    const settings = this.storage.getItem('audioSettings');
    return settings ? JSON.parse(settings) : {
      musicVolume: 0.5,
      soundVolume: 0.7,
      musicEnabled: true,
      soundEnabled: true
    };
  }

  // Generic getter/setter
  setItem(key, value) {
    this.storage.setItem(key, JSON.stringify(value));
  }

  getItem(key, defaultValue) {
    const value = this.storage.getItem(key);
    return value ? JSON.parse(value) : defaultValue;
  }
}
