'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { stretches, getStretchById, getStretchesByRegion, regions } from '../lib/stretches';
import { routines, getRoutineById } from '../lib/routines';
import { assessments, getAssessmentById, scoreAssessmentAngle, identifyWeaknesses, getRetestSchedule } from '../lib/assessments';
import { equipment, getProgramForWeakness, getRequiredEquipment, getRecommendedPurchases } from '../lib/equipment';
import { getProfile, saveProfile, createDefaultProfile, getSessions, saveSession, getStreak, exportData, clearAllData, getAssessmentResults, saveAssessmentResult, getOwnedEquipment, saveOwnedEquipment, getPainLog, addPainEntry, uploadMedia, getMedia } from '../lib/api-client';
import { calculateMobilityScore, getFormQuality, getFormColor, getMobilityScoreTrend, getPersonalBests } from '../lib/analytics';
import { initPose, detectPose, getAngle, drawSkeleton, evaluateFormCues, isInitialized } from '../lib/pose-engine';
import { createClient } from '../lib/supabase/client';

export default function Home() {
  const [view, setView] = useState('dashboard');
  const [profile, setProfile] = useState(null);
  const [showOnboarding, setShowOnboarding] = useState(false);
  const [selectedRegion, setSelectedRegion] = useState('all');
  const [selectedStretch, setSelectedStretch] = useState(null);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);
  const supabaseRef = useRef(null);
  function getSupabase() {
    if (!supabaseRef.current) supabaseRef.current = createClient();
    return supabaseRef.current;
  }

  // Session state
  const [activeRoutine, setActiveRoutine] = useState(null);
  const [currentStretchIndex, setCurrentStretchIndex] = useState(0);
  const [currentSide, setCurrentSide] = useState('left');
  const [timeRemaining, setTimeRemaining] = useState(0);
  const [isResting, setIsResting] = useState(false);
  const [restTime, setRestTime] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [showSidePrompt, setShowSidePrompt] = useState(false);
  const [sessionResults, setSessionResults] = useState([]);
  const [sessionComplete, setSessionComplete] = useState(false);
  const [sessionStartTime, setSessionStartTime] = useState(null);
  const [formMessages, setFormMessages] = useState([]);
  const [currentAngles, setCurrentAngles] = useState({});
  const [bestAngles, setBestAngles] = useState({});
  const [poseReady, setPoseReady] = useState(false);

  // Refs
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const animFrameRef = useRef(null);
  const timerRef = useRef(null);

  // Single stretch practice mode
  const [practiceStretch, setPracticeStretch] = useState(null);

  // Assessment state
  const [activeAssessment, setActiveAssessment] = useState(null);
  const [assessmentAngleIndex, setAssessmentAngleIndex] = useState(0);
  const [assessmentMeasurements, setAssessmentMeasurements] = useState({});
  const [assessmentCapturing, setAssessmentCapturing] = useState(false);
  const [assessmentComplete, setAssessmentComplete] = useState(false);
  const [assessmentScore, setAssessmentScore] = useState(null);
  const [assessmentWeaknesses, setAssessmentWeaknesses] = useState([]);

  useEffect(() => {
    getSupabase().auth.getUser().then(({ data: { user } }) => {
      if (user) setUser(user);
    });
  }, []);

  useEffect(() => {
    async function load() {
      const p = await getProfile();
      if (p) {
        setProfile(p);
        if (p.theme === 'light') {
          document.documentElement.setAttribute('data-theme', 'light');
        }
      } else {
        setShowOnboarding(true);
      }
      setLoading(false);
    }
    load();
  }, []);

  const completeOnboarding = useCallback(async (painAreas, painDetails) => {
    const p = await createDefaultProfile(painAreas);
    setProfile(p);
    setShowOnboarding(false);
    // Save initial pain entries
    if (painDetails && painDetails.length > 0) {
      for (const entry of painDetails) {
        await addPainEntry(entry);
      }
    }
  }, []);

  // ===== Camera + Pose Init Helper =====
  const initCameraAndPose = useCallback(async () => {
    try {
      if (!isInitialized()) {
        await initPose();
      }
      setPoseReady(true);
    } catch (err) {
      console.error('Failed to initialize pose detection:', err);
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'user', width: { ideal: 1280 }, height: { ideal: 720 } }
      });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (err) {
      console.error('Camera access denied:', err);
    }
  }, []);

  const stopCamera = useCallback(() => {
    if (videoRef.current?.srcObject) {
      videoRef.current.srcObject.getTracks().forEach(t => t.stop());
    }
    if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
  }, []);

  const startSession = useCallback(async (routineId) => {
    const routine = getRoutineById(routineId);
    if (!routine) return;
    setActiveRoutine(routine);
    setCurrentStretchIndex(0);
    setCurrentSide('left');
    setSessionResults([]);
    setSessionComplete(false);
    setSessionStartTime(Date.now());
    setBestAngles({});
    setFormMessages([]);
    setCurrentAngles({});
    setView('session');
    const firstStretchEntry = routine.sequence[0];
    const firstStretch = getStretchById(firstStretchEntry.stretchId);
    setTimeRemaining(firstStretchEntry.duration || firstStretch.duration);
    await initCameraAndPose();
  }, [initCameraAndPose]);

  const startPractice = useCallback(async (stretch) => {
    setPracticeStretch(stretch);
    setCurrentSide(stretch.sides === 2 ? 'left' : 'center');
    setTimeRemaining(stretch.duration);
    setBestAngles({});
    setFormMessages([]);
    setCurrentAngles({});
    setSessionComplete(false);
    setSessionResults([]);
    setSessionStartTime(Date.now());
    setView('session');
    setSelectedStretch(null);
    await initCameraAndPose();
  }, [initCameraAndPose]);

  // ===== Start Assessment =====
  const startAssessment = useCallback(async (assessmentId) => {
    const assessment = getAssessmentById(assessmentId);
    if (!assessment) return;
    setActiveAssessment(assessment);
    setAssessmentAngleIndex(0);
    setAssessmentMeasurements({});
    setAssessmentCapturing(false);
    setAssessmentComplete(false);
    setAssessmentScore(null);
    setAssessmentWeaknesses([]);
    setBestAngles({});
    setCurrentAngles({});
    setView('assessment_session');
    await initCameraAndPose();
  }, [initCameraAndPose]);

  const getCurrentStretch = useCallback(() => {
    if (practiceStretch) return practiceStretch;
    if (!activeRoutine) return null;
    const entry = activeRoutine.sequence[currentStretchIndex];
    if (!entry) return null;
    return getStretchById(entry.stretchId);
  }, [practiceStretch, activeRoutine, currentStretchIndex]);

  // Pose detection loop for stretching sessions
  useEffect(() => {
    if (view !== 'session' || !poseReady) return;
    const runDetection = () => {
      if (!videoRef.current || !canvasRef.current) {
        animFrameRef.current = requestAnimationFrame(runDetection);
        return;
      }
      const landmarks = detectPose(videoRef.current);
      const stretch = getCurrentStretch();
      if (landmarks && stretch && canvasRef.current) {
        const ctx = canvasRef.current.getContext('2d');
        canvasRef.current.width = videoRef.current.videoWidth || 1280;
        canvasRef.current.height = videoRef.current.videoHeight || 720;
        const measured = {};
        for (const [name, target] of Object.entries(stretch.targetAngles)) {
          const [a, b, c] = target.landmarks;
          measured[name] = getAngle(landmarks, a, b, c);
        }
        setCurrentAngles(measured);
        setBestAngles(prev => {
          const updated = { ...prev };
          for (const [name, value] of Object.entries(measured)) {
            if (value !== null && (updated[name] === undefined || value > updated[name])) {
              updated[name] = value;
            }
          }
          return updated;
        });
        const messages = evaluateFormCues(stretch.formCues, measured);
        setFormMessages(messages);
        drawSkeleton(ctx, landmarks, canvasRef.current.width, canvasRef.current.height, stretch.targetAngles, measured);
      }
      animFrameRef.current = requestAnimationFrame(runDetection);
    };
    animFrameRef.current = requestAnimationFrame(runDetection);
    return () => { if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current); };
  }, [view, poseReady, getCurrentStretch]);

  // Pose detection loop for assessment sessions
  useEffect(() => {
    if (view !== 'assessment_session' || !poseReady || !activeAssessment || assessmentComplete) return;
    const currentAngleSet = activeAssessment.angles[assessmentAngleIndex];
    if (!currentAngleSet) return;

    const runDetection = () => {
      if (!videoRef.current || !canvasRef.current) {
        animFrameRef.current = requestAnimationFrame(runDetection);
        return;
      }
      const landmarks = detectPose(videoRef.current);
      if (landmarks && canvasRef.current) {
        const ctx = canvasRef.current.getContext('2d');
        canvasRef.current.width = videoRef.current.videoWidth || 1280;
        canvasRef.current.height = videoRef.current.videoHeight || 720;

        const measured = {};
        const targetAnglesForDraw = {};
        for (const m of currentAngleSet.measurements) {
          const [a, b, c] = m.landmarks;
          measured[m.name] = getAngle(landmarks, a, b, c);
          targetAnglesForDraw[m.name] = {
            landmarks: m.landmarks,
            min: m.idealMin,
            max: m.idealMax,
            label: m.label
          };
        }
        setCurrentAngles(measured);

        if (assessmentCapturing) {
          setBestAngles(prev => {
            const updated = { ...prev };
            for (const [name, value] of Object.entries(measured)) {
              if (value !== null && (updated[name] === undefined || value > updated[name])) {
                updated[name] = value;
              }
            }
            return updated;
          });
        }

        drawSkeleton(ctx, landmarks, canvasRef.current.width, canvasRef.current.height, targetAnglesForDraw, measured);
      }
      animFrameRef.current = requestAnimationFrame(runDetection);
    };
    animFrameRef.current = requestAnimationFrame(runDetection);
    return () => { if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current); };
  }, [view, poseReady, activeAssessment, assessmentAngleIndex, assessmentCapturing, assessmentComplete]);

  // Assessment capture (5 second capture window)
  const captureAssessmentAngle = useCallback(() => {
    setAssessmentCapturing(true);
    setBestAngles({});
    setTimeout(() => {
      setAssessmentCapturing(false);
      // Save the captured angles for this camera position
      setBestAngles(captured => {
        const currentAngleSet = activeAssessment.angles[assessmentAngleIndex];
        setAssessmentMeasurements(prev => ({
          ...prev,
          [currentAngleSet.cameraPosition + '_' + assessmentAngleIndex]: { ...captured }
        }));
        return captured;
      });
    }, 5000);
  }, [activeAssessment, assessmentAngleIndex]);

  const nextAssessmentAngle = useCallback(() => {
    if (!activeAssessment) return;
    const nextIdx = assessmentAngleIndex + 1;
    if (nextIdx < activeAssessment.angles.length) {
      setAssessmentAngleIndex(nextIdx);
      setBestAngles({});
      setCurrentAngles({});
    } else {
      // Assessment complete — compute results
      const allMeasured = {};
      for (const angles of Object.values(assessmentMeasurements)) {
        Object.assign(allMeasured, angles);
      }
      // Also include current best angles
      Object.assign(allMeasured, bestAngles);

      // Score
      let totalScore = 0;
      let scoreCount = 0;
      for (const angleSet of activeAssessment.angles) {
        for (const m of angleSet.measurements) {
          const val = allMeasured[m.name];
          if (val != null) {
            totalScore += scoreAssessmentAngle(m, val);
            scoreCount++;
          }
        }
      }
      const overallScore = scoreCount > 0 ? Math.round(totalScore / scoreCount) : 0;
      const weaknesses = identifyWeaknesses(activeAssessment.id, allMeasured);

      setAssessmentScore(overallScore);
      setAssessmentWeaknesses(weaknesses);
      setAssessmentComplete(true);

      (async () => {
        const savedResult = await saveAssessmentResult({
          assessmentId: activeAssessment.id,
          angleResults: assessmentMeasurements,
          allMeasuredAngles: allMeasured,
          overallScore,
          identifiedWeaknesses: weaknesses
        });

        // Capture snapshot if canvas available
        if (canvasRef.current) {
          canvasRef.current.toBlob(async (blob) => {
            if (blob) {
              await uploadMedia(blob, 'assessment_snapshot', { assessmentId: activeAssessment?.id }, null, savedResult?.id);
            }
          }, 'image/jpeg', 0.8);
        }
      })();

      stopCamera();
    }
  }, [activeAssessment, assessmentAngleIndex, assessmentMeasurements, bestAngles, stopCamera]);

  // Timer for stretch sessions
  useEffect(() => {
    if (view !== 'session' || isPaused || sessionComplete) return;
    timerRef.current = setInterval(() => {
      if (isResting) {
        setRestTime(prev => {
          if (prev <= 1) { setIsResting(false); return 0; }
          return prev - 1;
        });
      } else {
        setTimeRemaining(prev => {
          if (prev <= 1) { handleStretchComplete(); return 0; }
          return prev - 1;
        });
      }
    }, 1000);
    return () => clearInterval(timerRef.current);
  }, [view, isPaused, isResting, sessionComplete]);

  const handleStretchComplete = useCallback(() => {
    const stretch = getCurrentStretch();
    if (!stretch) return;
    const result = {
      stretchId: stretch.id,
      side: currentSide,
      bestAngles: { ...bestAngles },
      avgFormScore: calculateAvgFormScore(stretch, bestAngles)
    };
    setSessionResults(prev => [...prev, result]);

    if (profile?.audioEnabled && 'speechSynthesis' in window) {
      speechSynthesis.cancel();
    }

    if (stretch.sides === 2 && currentSide === 'left') {
      setShowSidePrompt(true);
      setBestAngles({});
      setTimeout(() => {
        setShowSidePrompt(false);
        setCurrentSide('right');
        if (practiceStretch) {
          setTimeRemaining(practiceStretch.duration);
        } else if (activeRoutine) {
          const entry = activeRoutine.sequence[currentStretchIndex];
          setTimeRemaining(entry.duration || stretch.duration);
        }
      }, 3000);
      return;
    }

    if (practiceStretch) { finishSession(); return; }

    if (activeRoutine) {
      const entry = activeRoutine.sequence[currentStretchIndex];
      if (currentStretchIndex < activeRoutine.sequence.length - 1) {
        if (entry.restAfter > 0) {
          setIsResting(true);
          setRestTime(entry.restAfter);
          const nextEntry = activeRoutine.sequence[currentStretchIndex + 1];
          const nextStretch = getStretchById(nextEntry.stretchId);
          if (profile?.audioEnabled && 'speechSynthesis' in window) {
            const utterance = new SpeechSynthesisUtterance(`Rest. Next up: ${nextStretch.name}`);
            utterance.rate = 0.9;
            speechSynthesis.speak(utterance);
          }
        }
        setTimeout(() => {
          const nextIdx = currentStretchIndex + 1;
          setCurrentStretchIndex(nextIdx);
          const nextEntry = activeRoutine.sequence[nextIdx];
          const nextStretch = getStretchById(nextEntry.stretchId);
          setCurrentSide(nextStretch.sides === 2 ? 'left' : 'center');
          setTimeRemaining(nextEntry.duration || nextStretch.duration);
          setBestAngles({});
          setFormMessages([]);
        }, (entry.restAfter || 0) * 1000);
      } else {
        finishSession();
      }
    }
  }, [getCurrentStretch, currentSide, bestAngles, practiceStretch, activeRoutine, currentStretchIndex, profile]);

  const finishSession = useCallback(() => {
    stopCamera();
    const mobilityScore = calculateMobilityScore(sessionResults);
    (async () => {
      const savedSession = await saveSession({
        routineId: activeRoutine?.id || practiceStretch?.id || 'practice',
        routineName: activeRoutine?.name || practiceStretch?.name || 'Practice',
        duration: Math.round((Date.now() - sessionStartTime) / 1000),
        results: sessionResults,
        mobilityScore
      });

      // Capture snapshot if canvas available
      if (canvasRef.current) {
        canvasRef.current.toBlob(async (blob) => {
          if (blob) {
            await uploadMedia(blob, 'session_snapshot', { routineId: activeRoutine?.id }, savedSession?.id);
          }
        }, 'image/jpeg', 0.8);
      }
    })();
    setSessionComplete(true);
  }, [sessionResults, activeRoutine, practiceStretch, sessionStartTime, stopCamera]);

  const endSession = useCallback(() => {
    stopCamera();
    clearInterval(timerRef.current);
    setActiveRoutine(null);
    setPracticeStretch(null);
    setSessionComplete(false);
    setPoseReady(false);
    setView('dashboard');
  }, [stopCamera]);

  const endAssessment = useCallback(() => {
    stopCamera();
    setActiveAssessment(null);
    setAssessmentComplete(false);
    setPoseReady(false);
    setView('assess');
  }, [stopCamera]);

  function calculateAvgFormScore(stretch, angles) {
    if (!stretch || !angles || Object.keys(angles).length === 0) return 0;
    let total = 0, count = 0;
    for (const [name, target] of Object.entries(stretch.targetAngles)) {
      if (angles[name] !== undefined) {
        total += getFormQuality(angles[name], target.min, target.max);
        count++;
      }
    }
    return count > 0 ? Math.round((total / count) * 100) / 100 : 0;
  }

  const updateProfile = useCallback(async (updates) => {
    const updated = { ...profile, ...updates };
    await saveProfile(updated);
    setProfile(updated);
    if (updates.theme) {
      document.documentElement.setAttribute('data-theme', updates.theme === 'dark' ? '' : 'light');
      if (updates.theme === 'dark') document.documentElement.removeAttribute('data-theme');
    }
  }, [profile]);

  if (loading) return null;
  if (showOnboarding) return <Onboarding onComplete={completeOnboarding} />;

  return (
    <div className="app">
      {view !== 'session' && view !== 'assessment_session' && (
        <nav className="nav">
          <div className="nav-logo" onClick={() => setView('dashboard')}>
            StretchVision <span>AI Coach</span>
          </div>
          <div className="nav-links">
            <button className={`nav-link ${view === 'dashboard' ? 'active' : ''}`} onClick={() => setView('dashboard')}>Home</button>
            <button className={`nav-link ${view === 'assess' ? 'active' : ''}`} onClick={() => setView('assess')}>Assess</button>
            <button className={`nav-link ${view === 'improve' ? 'active' : ''}`} onClick={() => setView('improve')}>Improve</button>
            <button className={`nav-link ${view === 'library' ? 'active' : ''}`} onClick={() => setView('library')}>Library</button>
            <button className={`nav-link ${view === 'progress' ? 'active' : ''}`} onClick={() => setView('progress')}>Progress</button>
            <button className={`nav-link ${view === 'media_gallery' ? 'active' : ''}`} onClick={() => setView('media_gallery')}>Media</button>
            <button className={`nav-link ${view === 'settings' ? 'active' : ''}`} onClick={() => setView('settings')}>Settings</button>
            <button className="nav-link" onClick={async () => { await getSupabase().auth.signOut(); window.location.href = '/auth/login'; }}>Sign Out</button>
          </div>
        </nav>
      )}

      {view === 'dashboard' && (
        <main className="main">
          <DashboardView onStartSession={startSession} onNavigate={setView} />
        </main>
      )}
      {view === 'assess' && (
        <main className="main">
          <AssessView onStartAssessment={startAssessment} onNavigate={setView} />
        </main>
      )}
      {view === 'improve' && (
        <main className="main">
          <ImproveView onNavigate={setView} />
        </main>
      )}
      {view === 'pain' && (
        <main className="main">
          <PainLogView onNavigate={setView} />
        </main>
      )}
      {view === 'library' && (
        <main className="main">
          <LibraryView selectedRegion={selectedRegion} onSelectRegion={setSelectedRegion} onSelectStretch={setSelectedStretch} />
        </main>
      )}
      {view === 'progress' && (
        <main className="main">
          <ProgressView />
        </main>
      )}
      {view === 'media_gallery' && (
        <main className="main">
          <MediaGalleryView />
        </main>
      )}
      {view === 'settings' && (
        <main className="main">
          <SettingsView profile={profile} onUpdateProfile={updateProfile} onNavigate={setView} />
        </main>
      )}

      {view === 'session' && (
        <SessionView
          videoRef={videoRef} canvasRef={canvasRef} stretch={getCurrentStretch()}
          routine={activeRoutine} currentIndex={currentStretchIndex}
          totalStretches={activeRoutine?.sequence.length || 1}
          timeRemaining={timeRemaining} currentSide={currentSide}
          isResting={isResting} restTime={restTime} isPaused={isPaused}
          showSidePrompt={showSidePrompt} formMessages={formMessages}
          currentAngles={currentAngles} sessionComplete={sessionComplete}
          sessionResults={sessionResults}
          onTogglePause={() => setIsPaused(!isPaused)}
          onSkip={handleStretchComplete} onEnd={endSession}
        />
      )}

      {view === 'assessment_session' && (
        <AssessmentSessionView
          videoRef={videoRef} canvasRef={canvasRef}
          assessment={activeAssessment}
          angleIndex={assessmentAngleIndex}
          currentAngles={currentAngles}
          bestAngles={bestAngles}
          capturing={assessmentCapturing}
          complete={assessmentComplete}
          score={assessmentScore}
          weaknesses={assessmentWeaknesses}
          onCapture={captureAssessmentAngle}
          onNext={nextAssessmentAngle}
          onEnd={endAssessment}
          onNavigate={setView}
        />
      )}

      {selectedStretch && (
        <StretchDetailModal
          stretch={selectedStretch}
          onClose={() => setSelectedStretch(null)}
          onPractice={() => startPractice(selectedStretch)}
        />
      )}
    </div>
  );
}

// ======== ONBOARDING (Enhanced with pain details) ========
function Onboarding({ onComplete }) {
  const [step, setStep] = useState(1);
  const [selectedAreas, setSelectedAreas] = useState([]);
  const [painDetails, setPainDetails] = useState([]);
  const [currentPainEntry, setCurrentPainEntry] = useState({ location: '', type: 'aching', intensity: 5, triggers: '', notes: '' });

  const areas = [
    { id: 'neck', label: 'Neck', icon: '🦴' },
    { id: 'shoulders', label: 'Shoulders', icon: '💪' },
    { id: 'upper_back', label: 'Upper Back', icon: '🔄' },
    { id: 'lower_back', label: 'Lower Back', icon: '🦴' },
    { id: 'hips', label: 'Hips', icon: '🦵' },
    { id: 'knees', label: 'Knees', icon: '🦿' },
    { id: 'ankles_wrists', label: 'Ankles/Wrists', icon: '🤸' },
  ];

  const painTypes = ['sharp', 'dull', 'aching', 'burning', 'tingling', 'stiffness'];

  const toggle = (id) => {
    setSelectedAreas(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
  };

  const addPainDetail = () => {
    if (!currentPainEntry.location) return;
    setPainDetails(prev => [...prev, { ...currentPainEntry }]);
    setCurrentPainEntry({ location: '', type: 'aching', intensity: 5, triggers: '', notes: '' });
  };

  return (
    <div className="onboarding">
      <div className="onboarding-content">
        <h1>Welcome to StretchVision</h1>
        <p>Your AI-powered mobility and flexibility coach. Let&apos;s personalize your experience.</p>

        {step === 1 && (
          <>
            <h3>Where do you feel pain or stiffness?</h3>
            <div className="body-map">
              {areas.map(a => (
                <button key={a.id} className={`body-map-item ${selectedAreas.includes(a.id) ? 'selected' : ''}`} onClick={() => toggle(a.id)}>
                  <div className="body-icon">{a.icon}</div>
                  {a.label}
                </button>
              ))}
            </div>
            <button className="btn btn-primary btn-lg" onClick={() => selectedAreas.length > 0 ? setStep(2) : onComplete(selectedAreas, [])}>
              {selectedAreas.length > 0 ? 'Describe Your Pain' : 'Skip — No Pain'}
            </button>
          </>
        )}

        {step === 2 && (
          <>
            <h3>Describe your pain or discomfort</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', marginBottom: '16px', textAlign: 'left' }}>
              This helps us create targeted routines. Add an entry for each area that bothers you.
            </p>

            <div className="pain-form">
              <div className="pain-form-row">
                <label>Location</label>
                <select value={currentPainEntry.location} onChange={e => setCurrentPainEntry(p => ({ ...p, location: e.target.value }))}>
                  <option value="">Select area...</option>
                  {selectedAreas.map(a => <option key={a} value={a}>{areas.find(x => x.id === a)?.label}</option>)}
                </select>
              </div>
              <div className="pain-form-row">
                <label>Type of discomfort</label>
                <div className="pain-type-pills">
                  {painTypes.map(t => (
                    <button key={t} className={`pill ${currentPainEntry.type === t ? 'active' : ''}`} onClick={() => setCurrentPainEntry(p => ({ ...p, type: t }))}>
                      {t}
                    </button>
                  ))}
                </div>
              </div>
              <div className="pain-form-row">
                <label>Intensity: {currentPainEntry.intensity}/10</label>
                <input type="range" min="1" max="10" value={currentPainEntry.intensity} onChange={e => setCurrentPainEntry(p => ({ ...p, intensity: parseInt(e.target.value) }))} />
              </div>
              <div className="pain-form-row">
                <label>What triggers it?</label>
                <input type="text" placeholder="e.g., sitting for long periods, after exercise..." value={currentPainEntry.triggers} onChange={e => setCurrentPainEntry(p => ({ ...p, triggers: e.target.value }))} />
              </div>
              <div className="pain-form-row">
                <label>Additional notes</label>
                <input type="text" placeholder="e.g., worse in the morning, improving gradually..." value={currentPainEntry.notes} onChange={e => setCurrentPainEntry(p => ({ ...p, notes: e.target.value }))} />
              </div>
              <button className="btn btn-secondary" onClick={addPainDetail} disabled={!currentPainEntry.location}>Add Pain Entry</button>
            </div>

            {painDetails.length > 0 && (
              <div className="pain-entries-list">
                {painDetails.map((p, i) => (
                  <div key={i} className="pain-entry-item">
                    <strong>{areas.find(a => a.id === p.location)?.label}</strong> — {p.type}, intensity {p.intensity}/10
                    {p.triggers && <div className="pain-entry-detail">Triggers: {p.triggers}</div>}
                  </div>
                ))}
              </div>
            )}

            <div style={{ display: 'flex', gap: '12px', marginTop: '24px', justifyContent: 'center' }}>
              <button className="btn btn-secondary" onClick={() => setStep(1)}>Back</button>
              <button className="btn btn-primary btn-lg" onClick={() => onComplete(selectedAreas, painDetails)}>
                Get Started
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

// ======== DASHBOARD ========
function DashboardView({ onStartSession, onNavigate }) {
  const [sessions, setSessions] = useState([]);
  const [streak, setStreak] = useState(0);
  const [assessmentResults, setAssessmentResults] = useState([]);
  const [painLog, setPainLog] = useState([]);
  const [loadingData, setLoadingData] = useState(true);

  useEffect(() => {
    async function loadData() {
      const [s, st, ar, pl] = await Promise.all([
        getSessions(),
        getStreak(),
        getAssessmentResults(),
        getPainLog(),
      ]);
      setSessions(s);
      setStreak(st);
      setAssessmentResults(ar);
      setPainLog(pl);
      setLoadingData(false);
    }
    loadData();
  }, []);

  if (loadingData) return <div className="empty-state"><p>Loading...</p></div>;

  const lastSession = sessions[0];
  const mobilityScore = lastSession?.mobilityScore || 0;
  const retestSchedule = getRetestSchedule(assessmentResults);
  const dueTests = retestSchedule.filter(r => r.isDue);

  return (
    <>
      <div className="dashboard-hero">
        <h1>Ready to Move?</h1>
        <p>Assess your mobility, follow targeted improvement programs, and track your progress.</p>
      </div>

      <div className="stats-row">
        <div className="stat-card">
          <div className="stat-value">{streak}</div>
          <div className="stat-label">Day Streak</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{sessions.length}</div>
          <div className="stat-label">Total Sessions</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{mobilityScore}</div>
          <div className="stat-label">Mobility Score</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{assessmentResults.length}</div>
          <div className="stat-label">Assessments Done</div>
        </div>
      </div>

      {dueTests.length > 0 && (
        <>
          <h2 className="section-title">Tests Due for Retest</h2>
          <div className="routine-grid" style={{ marginBottom: '32px' }}>
            {dueTests.slice(0, 3).map(r => (
              <div key={r.assessment.id} className="routine-card" style={{ borderColor: 'var(--warning)' }} onClick={() => onNavigate('assess')}>
                <h3>{r.assessment.name}</h3>
                <p>{r.lastTaken ? `Last taken ${r.daysSince} days ago` : 'Never taken'}</p>
                <div className="routine-meta">
                  <span>{r.assessment.category.replace(/_/g, ' ')}</span>
                  <span style={{ color: 'var(--warning)' }}>Retest due</span>
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {assessmentResults.length === 0 && (
        <div className="card" style={{ marginBottom: '32px', textAlign: 'center', padding: '40px', cursor: 'pointer' }} onClick={() => onNavigate('assess')}>
          <h3 style={{ marginBottom: '8px' }}>Start Your Mobility Assessment</h3>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '16px' }}>
            Take 10 camera-based tests from multiple angles to identify your specific weaknesses and get a personalized improvement plan.
          </p>
          <button className="btn btn-primary btn-lg">Begin Assessment</button>
        </div>
      )}

      <h2 className="section-title">Routines</h2>
      <div className="routine-grid">
        {routines.map(routine => (
          <div key={routine.id} className="routine-card" onClick={() => onStartSession(routine.id)}>
            <h3>{routine.name}</h3>
            <p>{routine.description}</p>
            <div className="routine-meta">
              <span>{routine.duration} min</span>
              <span>{routine.sequence.length} stretches</span>
              <span>{routine.goal.replace(/_/g, ' ')}</span>
            </div>
          </div>
        ))}
      </div>

      <h2 className="section-title">Quick Access</h2>
      <div className="routine-grid">
        <div className="routine-card" onClick={() => onNavigate('assess')}>
          <h3>Mobility Assessments</h3>
          <p>10 camera-based tests performed from multiple angles to identify your specific weaknesses.</p>
          <div className="routine-meta"><span>10 tests</span><span>Multi-angle analysis</span></div>
        </div>
        <div className="routine-card" onClick={() => onNavigate('improve')}>
          <h3>Improvement Programs</h3>
          <p>Targeted exercise programs based on your identified weaknesses, with equipment recommendations.</p>
          <div className="routine-meta"><span>12 programs</span><span>Equipment guidance</span></div>
        </div>
        <div className="routine-card" onClick={() => onNavigate('pain')}>
          <h3>Pain Log</h3>
          <p>Track pain and discomfort over time to see how your mobility work is helping.</p>
          <div className="routine-meta"><span>{painLog.length} entries</span></div>
        </div>
        <div className="routine-card" onClick={() => onNavigate('library')}>
          <h3>Stretch Library</h3>
          <p>Browse all {stretches.length} stretches organized by body region.</p>
          <div className="routine-meta"><span>{stretches.length} stretches</span><span>{regions.length} regions</span></div>
        </div>
      </div>
    </>
  );
}

// ======== ASSESS VIEW ========
function AssessView({ onStartAssessment, onNavigate }) {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [assessmentResults, setAssessmentResults] = useState([]);
  const [loadingData, setLoadingData] = useState(true);

  useEffect(() => {
    async function loadData() {
      const ar = await getAssessmentResults();
      setAssessmentResults(ar);
      setLoadingData(false);
    }
    loadData();
  }, []);

  if (loadingData) return <div className="empty-state"><p>Loading...</p></div>;

  const retestSchedule = getRetestSchedule(assessmentResults);

  const categories = [
    { id: 'all', name: 'All' },
    { id: 'functional', name: 'Functional' },
    { id: 'hip_mobility', name: 'Hip Mobility' },
    { id: 'shoulder_mobility', name: 'Shoulder Mobility' },
    { id: 'spine_mobility', name: 'Spine Mobility' },
    { id: 'ankle_mobility', name: 'Ankle Mobility' },
  ];

  const filtered = selectedCategory === 'all' ? assessments : assessments.filter(a => a.category === selectedCategory);

  // Get the latest result for each assessment
  const getLatestResult = (assessmentId) => {
    return assessmentResults.filter(r => r.assessmentId === assessmentId).sort((a, b) => new Date(b.date) - new Date(a.date))[0];
  };

  return (
    <>
      <h2 className="section-title">Mobility Assessments</h2>
      <p style={{ color: 'var(--text-secondary)', marginBottom: '24px' }}>
        Each test uses your camera from multiple angles to build a complete picture of your mobility. Results identify specific weaknesses and generate targeted improvement programs.
      </p>

      {/* Retest Schedule */}
      {assessmentResults.length > 0 && (
        <div className="card" style={{ marginBottom: '24px' }}>
          <h3 style={{ marginBottom: '12px' }}>Retest Schedule</h3>
          <div className="retest-schedule">
            {retestSchedule.map(r => (
              <div key={r.assessment.id} className="retest-row">
                <span className="retest-name">{r.assessment.name}</span>
                <span className={`retest-status ${r.isDue ? 'due' : ''}`}>
                  {r.isDue ? (r.lastTaken ? 'Retest Due' : 'Not Tested') : `Due in ${r.dueIn} days`}
                </span>
                {r.isDue && (
                  <button className="btn btn-primary btn-sm" onClick={() => onStartAssessment(r.assessment.id)}>Test Now</button>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="region-tabs">
        {categories.map(c => (
          <button key={c.id} className={`region-tab ${selectedCategory === c.id ? 'active' : ''}`} onClick={() => setSelectedCategory(c.id)}>
            {c.name}
          </button>
        ))}
      </div>

      <div className="stretch-grid">
        {filtered.map(a => {
          const latestResult = getLatestResult(a.id);
          const scheduleItem = retestSchedule.find(r => r.assessment.id === a.id);
          return (
            <div key={a.id} className="stretch-card" onClick={() => onStartAssessment(a.id)}>
              <h4>{a.name}</h4>
              <p>{a.description}</p>
              <div style={{ fontSize: '0.75rem', color: 'var(--muted)', marginBottom: '8px' }}>
                {a.angles.length} camera angle{a.angles.length > 1 ? 's' : ''} required
              </div>
              {latestResult && (
                <div className="assessment-result-mini">
                  <span className={`score-badge ${latestResult.overallScore >= 70 ? 'good' : latestResult.overallScore >= 40 ? 'ok' : 'bad'}`}>
                    Score: {latestResult.overallScore}
                  </span>
                  {latestResult.identifiedWeaknesses?.length > 0 && (
                    <span className="weakness-count">{latestResult.identifiedWeaknesses.length} weakness{latestResult.identifiedWeaknesses.length > 1 ? 'es' : ''}</span>
                  )}
                </div>
              )}
              <div className="stretch-tags">
                <span className="tag">{a.category.replace(/_/g, ' ')}</span>
                {scheduleItem?.isDue && <span className="tag" style={{ color: 'var(--warning)' }}>retest due</span>}
                {!latestResult && <span className="tag" style={{ color: 'var(--primary)' }}>not tested</span>}
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}

// ======== ASSESSMENT SESSION VIEW ========
function AssessmentSessionView({
  videoRef, canvasRef, assessment, angleIndex, currentAngles, bestAngles,
  capturing, complete, score, weaknesses, onCapture, onNext, onEnd, onNavigate
}) {
  if (complete) {
    return (
      <div className="main">
        <div className="session-complete">
          <h2>Assessment Complete: {assessment.name}</h2>
          <div className="score-display">{score}</div>
          <div className="score-label">
            {score >= 85 ? 'Excellent' : score >= 65 ? 'Good' : score >= 40 ? 'Fair' : 'Needs Work'}
          </div>

          {weaknesses.length > 0 ? (
            <>
              <h3 style={{ marginBottom: '16px', marginTop: '24px' }}>Identified Weaknesses</h3>
              <div className="results-grid">
                {weaknesses.map((w, i) => (
                  <div key={i} className="result-card">
                    <h4 style={{ color: w.severity === 'severe' ? 'var(--danger)' : w.severity === 'moderate' ? 'var(--warning)' : 'var(--text-secondary)' }}>
                      {w.weakness.replace(/_/g, ' ')}
                    </h4>
                    <div className="result-side">{w.severity}</div>
                    <p style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)', marginTop: '8px' }}>{w.explanation}</p>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <p style={{ color: 'var(--success)', marginTop: '16px' }}>No significant weaknesses detected. Great mobility!</p>
          )}

          <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', marginTop: '24px' }}>
            {weaknesses.length > 0 && (
              <button className="btn btn-primary btn-lg" onClick={() => { onEnd(); setTimeout(() => onNavigate('improve'), 100); }}>
                View Improvement Plan
              </button>
            )}
            <button className="btn btn-secondary btn-lg" onClick={onEnd}>Back to Assessments</button>
          </div>
        </div>
      </div>
    );
  }

  const currentAngleSet = assessment?.angles[angleIndex];

  return (
    <div className="session-container">
      <div className="camera-area">
        <video ref={videoRef} autoPlay playsInline muted />
        <canvas ref={canvasRef} />

        <div className="session-overlay">
          <div className="session-info">
            <h3>{assessment?.name}</h3>
            <div style={{ fontSize: '0.8125rem', color: 'var(--primary)', marginBottom: '4px' }}>
              Angle {angleIndex + 1} of {assessment?.angles.length}: {currentAngleSet?.cameraPosition.replace(/_/g, ' ')}
            </div>
            <div className="session-instruction">{currentAngleSet?.instruction}</div>

            {capturing && (
              <div style={{ marginTop: '8px', padding: '8px', background: 'rgba(0,230,118,0.15)', borderRadius: '8px', color: 'var(--success)', fontWeight: 700 }}>
                Capturing... Hold your position!
              </div>
            )}

            {currentAngleSet && (
              <div className="angle-readouts" style={{ marginTop: '8px' }}>
                {currentAngleSet.measurements.map(m => {
                  const val = currentAngles[m.name];
                  const scoreVal = val != null ? scoreAssessmentAngle(m, val) : null;
                  const colorClass = scoreVal != null ? (scoreVal >= 70 ? 'good' : scoreVal >= 40 ? 'ok' : 'bad') : '';
                  return (
                    <div key={m.name} className="angle-readout">
                      <span className="angle-label">{m.label}</span>
                      <span className={`angle-value ${colorClass}`}>
                        {val != null ? `${val}°` : '--'}
                      </span>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          <div className="feedback-panel">
            <div className="feedback-message feedback-good" style={{ marginBottom: '8px' }}>
              Position yourself as instructed, then capture.
            </div>
          </div>
        </div>
      </div>

      <div className="session-bottom">
        <div className="session-controls">
          {!capturing && (
            <button className="btn btn-primary btn-sm" onClick={onCapture}>
              Capture (5s)
            </button>
          )}
          {capturing && (
            <button className="btn btn-secondary btn-sm" disabled>
              Capturing...
            </button>
          )}
        </div>

        <div className="progress-dots">
          {assessment?.angles.map((_, i) => (
            <div key={i} className={`progress-dot ${i < angleIndex ? 'completed' : ''} ${i === angleIndex ? 'current' : ''}`} />
          ))}
        </div>

        <div className="session-controls">
          <button className="btn btn-secondary btn-sm" onClick={onNext}>
            {angleIndex < assessment?.angles.length - 1 ? 'Next Angle' : 'Finish'}
          </button>
          <button className="btn btn-danger btn-sm" onClick={onEnd}>End</button>
        </div>
      </div>
    </div>
  );
}

// ======== IMPROVE VIEW ========
function ImproveView({ onNavigate }) {
  const [assessmentResults, setAssessmentResults] = useState([]);
  const [ownedIds, setOwnedIds] = useState([]);
  const [expandedWeakness, setExpandedWeakness] = useState(null);
  const [loadingData, setLoadingData] = useState(true);

  useEffect(() => {
    async function loadData() {
      const [ar, eq] = await Promise.all([
        getAssessmentResults(),
        getOwnedEquipment(),
      ]);
      setAssessmentResults(ar);
      setOwnedIds(eq);
      setLoadingData(false);
    }
    loadData();
  }, []);

  if (loadingData) return <div className="empty-state"><p>Loading...</p></div>;

  // Collect all unique weaknesses from assessments
  const allWeaknesses = [];
  const seenWeaknesses = new Set();
  for (const result of assessmentResults) {
    for (const w of result.identifiedWeaknesses || []) {
      if (!seenWeaknesses.has(w.weakness)) {
        seenWeaknesses.add(w.weakness);
        allWeaknesses.push(w);
      }
    }
  }

  // Sort by severity
  const severityOrder = { severe: 0, moderate: 1, mild: 2 };
  allWeaknesses.sort((a, b) => severityOrder[a.severity] - severityOrder[b.severity]);

  const weaknessIds = allWeaknesses.map(w => w.weakness);
  const purchaseRecs = getRecommendedPurchases(weaknessIds, ownedIds);

  const toggleOwned = async (eqId) => {
    const updated = ownedIds.includes(eqId) ? ownedIds.filter(id => id !== eqId) : [...ownedIds, eqId];
    setOwnedIds(updated);
    await saveOwnedEquipment(updated);
  };

  return (
    <>
      <h2 className="section-title">Improvement Programs</h2>

      {allWeaknesses.length === 0 ? (
        <div className="empty-state">
          <p>No weaknesses identified yet.</p>
          <p style={{ fontSize: '0.875rem', color: 'var(--muted)' }}>Complete mobility assessments to identify your specific areas for improvement.</p>
          <button className="btn btn-primary" style={{ marginTop: '16px' }} onClick={() => onNavigate('assess')}>Take an Assessment</button>
        </div>
      ) : (
        <>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '24px' }}>
            Based on {assessmentResults.length} assessment{assessmentResults.length > 1 ? 's' : ''}, we found {allWeaknesses.length} area{allWeaknesses.length > 1 ? 's' : ''} to improve.
          </p>

          {/* Equipment Section */}
          <div className="card" style={{ marginBottom: '24px' }}>
            <h3 style={{ marginBottom: '12px' }}>Your Equipment</h3>
            <p style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)', marginBottom: '16px' }}>
              Check the equipment you own. Programs will show alternatives for equipment you don&apos;t have.
            </p>
            <div className="equipment-grid">
              {equipment.map(e => (
                <button key={e.id} className={`equipment-item ${ownedIds.includes(e.id) ? 'owned' : ''}`} onClick={() => toggleOwned(e.id)}>
                  <div className="equipment-name">{e.name}</div>
                  <div className="equipment-price">{e.priceRange}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Purchase Recommendations */}
          {purchaseRecs.length > 0 && (
            <div className="card" style={{ marginBottom: '24px' }}>
              <h3 style={{ marginBottom: '12px' }}>Recommended Purchases</h3>
              <p style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)', marginBottom: '16px' }}>
                This equipment would enhance your improvement programs.
              </p>
              {purchaseRecs.map(e => (
                <div key={e.id} className="purchase-rec">
                  <div>
                    <strong>{e.name}</strong>
                    <span className={`tag tag-difficulty-${e.priority === 'essential' ? 'beginner' : e.priority === 'recommended' ? 'intermediate' : 'advanced'}`} style={{ marginLeft: '8px' }}>
                      {e.priority.replace(/_/g, ' ')}
                    </span>
                    <div style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)' }}>{e.purchaseReason}</div>
                  </div>
                  <div style={{ fontWeight: 700, color: 'var(--primary)', whiteSpace: 'nowrap' }}>{e.priceRange}</div>
                </div>
              ))}
            </div>
          )}

          {/* Weakness Programs */}
          <h3 className="section-title">Targeted Programs</h3>
          {allWeaknesses.map(w => {
            const program = getProgramForWeakness(w.weakness);
            const isExpanded = expandedWeakness === w.weakness;
            return (
              <div key={w.weakness} className="card" style={{ marginBottom: '16px', cursor: 'pointer' }} onClick={() => setExpandedWeakness(isExpanded ? null : w.weakness)}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <h4 style={{ color: w.severity === 'severe' ? 'var(--danger)' : w.severity === 'moderate' ? 'var(--warning)' : 'var(--text-secondary)' }}>
                      {w.weakness.replace(/_/g, ' ')}
                    </h4>
                    <div style={{ fontSize: '0.8125rem', color: 'var(--muted)' }}>
                      {w.severity} | {program ? `${program.exercises.length} exercises, ${program.frequencyPerWeek}x/week, ~${program.expectedImprovementWeeks} weeks` : 'No program available'}
                    </div>
                  </div>
                  <span style={{ color: 'var(--muted)', fontSize: '1.25rem' }}>{isExpanded ? '−' : '+'}</span>
                </div>
                <p style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)', marginTop: '8px' }}>{w.explanation}</p>

                {isExpanded && program && (
                  <div className="program-exercises" onClick={e => e.stopPropagation()}>
                    {program.exercises.map((ex, i) => {
                      const hasEquipment = ex.equipment.every(eqId => ownedIds.includes(eqId));
                      const needsEquipment = ex.equipment.length > 0;
                      return (
                        <div key={i} className="exercise-card">
                          <h5>{ex.name}</h5>
                          <p>{ex.description}</p>
                          <div className="exercise-meta">
                            <span>{ex.sets} sets x {ex.reps}</span>
                            {needsEquipment && (
                              <span style={{ color: hasEquipment ? 'var(--success)' : 'var(--warning)' }}>
                                {hasEquipment ? 'Equipment ready' : 'Equipment needed'}
                              </span>
                            )}
                            {!needsEquipment && <span style={{ color: 'var(--success)' }}>Bodyweight</span>}
                          </div>
                          {needsEquipment && !hasEquipment && ex.noEquipmentAlternative && (
                            <div className="alternative-note">
                              Alternative: {ex.noEquipmentAlternative}
                            </div>
                          )}
                          <div className="exercise-meta" style={{ marginTop: '4px' }}>
                            <span style={{ color: 'var(--muted)', fontSize: '0.75rem' }}>Progress: {ex.progressionCriteria}</span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </>
      )}
    </>
  );
}

// ======== PAIN LOG VIEW ========
function PainLogView({ onNavigate }) {
  const [painLog, setPainLog] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [entry, setEntry] = useState({ location: '', type: 'aching', intensity: 5, triggers: '', notes: '' });

  const areas = [
    { id: 'neck', label: 'Neck' }, { id: 'shoulders', label: 'Shoulders' },
    { id: 'upper_back', label: 'Upper Back' }, { id: 'lower_back', label: 'Lower Back' },
    { id: 'hips', label: 'Hips' }, { id: 'knees', label: 'Knees' },
    { id: 'ankles_wrists', label: 'Ankles/Wrists' },
  ];
  const painTypes = ['sharp', 'dull', 'aching', 'burning', 'tingling', 'stiffness'];

  useEffect(() => {
    async function loadData() {
      const pl = await getPainLog();
      setPainLog(pl);
    }
    loadData();
  }, []);

  const handleAdd = async () => {
    if (!entry.location) return;
    const newEntry = await addPainEntry(entry);
    if (newEntry) {
      setPainLog(prev => [newEntry, ...prev]);
    }
    setEntry({ location: '', type: 'aching', intensity: 5, triggers: '', notes: '' });
    setShowForm(false);
  };

  return (
    <>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <h2 className="section-title" style={{ marginBottom: 0 }}>Pain & Discomfort Log</h2>
        <button className="btn btn-primary btn-sm" onClick={() => setShowForm(!showForm)}>
          {showForm ? 'Cancel' : 'Add Entry'}
        </button>
      </div>

      {showForm && (
        <div className="card" style={{ marginBottom: '24px' }}>
          <div className="pain-form">
            <div className="pain-form-row">
              <label>Location</label>
              <select value={entry.location} onChange={e => setEntry(p => ({ ...p, location: e.target.value }))}>
                <option value="">Select area...</option>
                {areas.map(a => <option key={a.id} value={a.id}>{a.label}</option>)}
              </select>
            </div>
            <div className="pain-form-row">
              <label>Type</label>
              <div className="pain-type-pills">
                {painTypes.map(t => (
                  <button key={t} className={`pill ${entry.type === t ? 'active' : ''}`} onClick={() => setEntry(p => ({ ...p, type: t }))}>
                    {t}
                  </button>
                ))}
              </div>
            </div>
            <div className="pain-form-row">
              <label>Intensity: {entry.intensity}/10</label>
              <input type="range" min="1" max="10" value={entry.intensity} onChange={e => setEntry(p => ({ ...p, intensity: parseInt(e.target.value) }))} />
            </div>
            <div className="pain-form-row">
              <label>Triggers</label>
              <input type="text" placeholder="What triggers it?" value={entry.triggers} onChange={e => setEntry(p => ({ ...p, triggers: e.target.value }))} />
            </div>
            <div className="pain-form-row">
              <label>Notes</label>
              <input type="text" placeholder="Additional notes..." value={entry.notes} onChange={e => setEntry(p => ({ ...p, notes: e.target.value }))} />
            </div>
            <button className="btn btn-primary" onClick={handleAdd} disabled={!entry.location}>Save Entry</button>
          </div>
        </div>
      )}

      {painLog.length === 0 ? (
        <div className="empty-state">
          <p>No pain entries yet. Track your pain and discomfort to see trends over time.</p>
        </div>
      ) : (
        <>
          {/* Pain intensity chart */}
          {painLog.length > 1 && (
            <div className="chart-container">
              <h3>Pain Intensity Over Time</h3>
              <svg className="chart-svg" viewBox={`0 0 ${Math.max(painLog.length * 40, 200)} 200`} preserveAspectRatio="none">
                <polyline
                  fill="none"
                  stroke="var(--danger)"
                  strokeWidth="2"
                  points={painLog.map((p, i) => `${i * 40 + 20},${200 - (p.intensity / 10) * 180}`).join(' ')}
                />
                {painLog.map((p, i) => (
                  <circle key={i} cx={i * 40 + 20} cy={200 - (p.intensity / 10) * 180} r="4" fill="var(--danger)" />
                ))}
              </svg>
            </div>
          )}

          <div className="session-log">
            {painLog.slice().reverse().map((p, i) => (
              <div key={i} className="session-log-item" style={{ flexDirection: 'column', alignItems: 'flex-start', gap: '4px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%' }}>
                  <span className="log-routine">{areas.find(a => a.id === p.location)?.label || p.location}</span>
                  <span className="log-date">{new Date(p.date).toLocaleDateString()}</span>
                </div>
                <div style={{ display: 'flex', gap: '12px', fontSize: '0.8125rem', color: 'var(--text-secondary)' }}>
                  <span>{p.type}</span>
                  <span style={{ color: p.intensity >= 7 ? 'var(--danger)' : p.intensity >= 4 ? 'var(--warning)' : 'var(--success)' }}>
                    Intensity: {p.intensity}/10
                  </span>
                  {p.triggers && <span>Triggers: {p.triggers}</span>}
                </div>
                {p.notes && <div style={{ fontSize: '0.75rem', color: 'var(--muted)' }}>{p.notes}</div>}
              </div>
            ))}
          </div>
        </>
      )}
    </>
  );
}

// ======== LIBRARY ========
function LibraryView({ selectedRegion, onSelectRegion, onSelectStretch }) {
  const filtered = selectedRegion === 'all' ? stretches : getStretchesByRegion(selectedRegion);
  return (
    <>
      <h2 className="section-title">Stretch Library</h2>
      <div className="region-tabs">
        <button className={`region-tab ${selectedRegion === 'all' ? 'active' : ''}`} onClick={() => onSelectRegion('all')}>All</button>
        {regions.map(r => (
          <button key={r.id} className={`region-tab ${selectedRegion === r.id ? 'active' : ''}`} onClick={() => onSelectRegion(r.id)}>
            {r.icon} {r.name}
          </button>
        ))}
      </div>
      <div className="stretch-grid">
        {filtered.map(s => (
          <div key={s.id} className="stretch-card" onClick={() => onSelectStretch(s)}>
            <h4>{s.name}</h4>
            <p>{s.description}</p>
            <div className="stretch-tags">
              <span className={`tag tag-difficulty-${s.difficulty}`}>{s.difficulty}</span>
              <span className="tag">{s.region.replace(/_/g, ' ')}</span>
              <span className="tag">{s.duration}s{s.sides === 2 ? '/side' : ''}</span>
              {s.goals.map(g => <span key={g} className="tag">{g.replace(/_/g, ' ')}</span>)}
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

// ======== STRETCH DETAIL MODAL ========
function StretchDetailModal({ stretch, onClose, onPractice }) {
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <h2>{stretch.name}</h2>
        <div className="modal-meta">
          <span>{stretch.region.replace(/_/g, ' ')}</span>
          <span>{stretch.difficulty}</span>
          <span>{stretch.duration}s{stretch.sides === 2 ? ' per side' : ''}</span>
          <span>Camera: {stretch.cameraAngle}</span>
        </div>
        <p>{stretch.description}</p>
        <h4>Instructions</h4>
        <ol className="instructions-list">
          {stretch.instructions.map((inst, i) => (
            <li key={i} data-step={i + 1}>{inst}</li>
          ))}
        </ol>
        <h4>Target Angles</h4>
        <div className="angle-readouts">
          {Object.entries(stretch.targetAngles).map(([name, target]) => (
            <div key={name} className="angle-readout">
              <span className="angle-label">{target.label}</span>
              <span className="angle-value">{target.min}° - {target.max}°</span>
            </div>
          ))}
        </div>
        <div className="modal-actions">
          <button className="btn btn-primary" onClick={onPractice}>Practice This</button>
          <button className="btn btn-secondary" onClick={onClose}>Close</button>
        </div>
      </div>
    </div>
  );
}

// ======== SESSION VIEW ========
function SessionView({
  videoRef, canvasRef, stretch, routine, currentIndex, totalStretches,
  timeRemaining, currentSide, isResting, restTime, isPaused, showSidePrompt,
  formMessages, currentAngles, sessionComplete, sessionResults,
  onTogglePause, onSkip, onEnd
}) {
  if (sessionComplete) {
    const mobilityScore = calculateMobilityScore(sessionResults);
    return (
      <div className="main">
        <div className="session-complete">
          <h2>Session Complete!</h2>
          <div className="score-display">{mobilityScore}</div>
          <div className="score-label">Mobility Score</div>
          {sessionResults.length > 0 && (
            <div className="results-grid">
              {sessionResults.map((r, i) => {
                const s = getStretchById(r.stretchId);
                return (
                  <div key={i} className="result-card">
                    <h4>{s?.name || r.stretchId}</h4>
                    <div className="result-side">{r.side}</div>
                    <div className="result-angles">
                      {Object.entries(r.bestAngles).map(([name, val]) => (
                        <div key={name} className="result-angle-row">
                          <span className="angle-label">{s?.targetAngles[name]?.label || name}</span>
                          <span className="angle-value">{val}°</span>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
          <button className="btn btn-primary btn-lg" onClick={onEnd}>Back to Dashboard</button>
        </div>
      </div>
    );
  }

  return (
    <div className="session-container">
      <div className="camera-area">
        <video ref={videoRef} autoPlay playsInline muted />
        <canvas ref={canvasRef} />
        <div className="session-overlay">
          <div className="session-info">
            <h3>{stretch?.name || 'Loading...'}</h3>
            <div className="session-timer">{formatTime(timeRemaining)}</div>
            {currentSide !== 'center' && <div className="session-instruction">Side: {currentSide}</div>}
            {stretch?.instructions[0] && <div className="session-instruction">{stretch.instructions[0]}</div>}
            {stretch && (
              <div className="angle-readouts">
                {Object.entries(stretch.targetAngles).map(([name, target]) => {
                  const val = currentAngles[name];
                  const quality = val != null ? getFormQuality(val, target.min, target.max) : null;
                  const colorClass = quality != null ? getFormColor(quality) : '';
                  return (
                    <div key={name} className="angle-readout">
                      <span className="angle-label">{target.label}</span>
                      <span className={`angle-value ${colorClass === 'green' ? 'good' : colorClass === 'yellow' ? 'ok' : colorClass === 'red' ? 'bad' : ''}`}>
                        {val != null ? `${val}°` : '--'}
                      </span>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
          <div className="feedback-panel">
            {formMessages.length > 0 ? (
              formMessages.map((msg, i) => (
                <div key={i} className="feedback-message feedback-warning">{msg}</div>
              ))
            ) : (
              <div className="feedback-message feedback-good">Form looks good!</div>
            )}
          </div>
        </div>
        {showSidePrompt && (
          <div className="side-prompt">
            <h3>Switch Sides</h3>
            <p>Get ready for the right side</p>
          </div>
        )}
        {isResting && (
          <div className="rest-overlay">
            <h3>Rest</h3>
            <div className="rest-timer">{restTime}s</div>
            {routine && currentIndex < routine.sequence.length - 1 && (
              <p>Next: {getStretchById(routine.sequence[currentIndex + 1].stretchId)?.name}</p>
            )}
          </div>
        )}
      </div>
      <div className="session-bottom">
        <div className="session-controls">
          <button className="btn btn-secondary btn-sm" onClick={onTogglePause}>{isPaused ? 'Resume' : 'Pause'}</button>
          <button className="btn btn-secondary btn-sm" onClick={onSkip}>Skip</button>
        </div>
        {routine && (
          <div className="progress-dots">
            {routine.sequence.map((_, i) => (
              <div key={i} className={`progress-dot ${i < currentIndex ? 'completed' : ''} ${i === currentIndex ? 'current' : ''}`} />
            ))}
          </div>
        )}
        <div className="session-controls">
          <button className="btn btn-danger btn-sm" onClick={onEnd}>End</button>
        </div>
      </div>
    </div>
  );
}

// ======== PROGRESS VIEW ========
function ProgressView() {
  const [sessions, setSessions] = useState([]);
  const [assessmentResults, setAssessmentResults] = useState([]);
  const [streak, setStreak] = useState(0);
  const [loadingData, setLoadingData] = useState(true);

  useEffect(() => {
    async function loadData() {
      const [s, ar, st] = await Promise.all([
        getSessions(),
        getAssessmentResults(),
        getStreak(),
      ]);
      setSessions(s);
      setAssessmentResults(ar);
      setStreak(st);
      setLoadingData(false);
    }
    loadData();
  }, []);

  if (loadingData) return <div className="empty-state"><p>Loading...</p></div>;

  const trend = getMobilityScoreTrend(sessions);
  const bests = getPersonalBests(sessions);

  if (sessions.length === 0 && assessmentResults.length === 0) {
    return (
      <div className="empty-state">
        <p>No sessions or assessments yet. Complete a routine or assessment to start tracking!</p>
      </div>
    );
  }

  const maxScore = Math.max(...trend.map(t => t.score), 1);

  return (
    <>
      <div className="progress-header">
        <h2 className="section-title">Your Progress</h2>
      </div>
      <div className="stats-row">
        <div className="stat-card"><div className="stat-value">{streak}</div><div className="stat-label">Day Streak</div></div>
        <div className="stat-card"><div className="stat-value">{sessions.length}</div><div className="stat-label">Total Sessions</div></div>
        <div className="stat-card"><div className="stat-value">{assessmentResults.length}</div><div className="stat-label">Assessments</div></div>
        <div className="stat-card"><div className="stat-value">{bests.length}</div><div className="stat-label">Personal Bests</div></div>
      </div>

      {trend.length > 1 && (
        <div className="chart-container">
          <h3>Mobility Score Over Time</h3>
          <svg className="chart-svg" viewBox={`0 0 ${Math.max(trend.length * 40, 200)} 200`} preserveAspectRatio="none">
            <polyline fill="none" stroke="#6c5ce7" strokeWidth="2" points={trend.map((t, i) => `${i * 40 + 20},${200 - (t.score / maxScore) * 180}`).join(' ')} />
            {trend.map((t, i) => <circle key={i} cx={i * 40 + 20} cy={200 - (t.score / maxScore) * 180} r="4" fill="#6c5ce7" />)}
          </svg>
        </div>
      )}

      {/* Assessment Score Trend */}
      {assessmentResults.length > 1 && (
        <div className="chart-container">
          <h3>Assessment Scores Over Time</h3>
          <svg className="chart-svg" viewBox={`0 0 ${Math.max(assessmentResults.length * 50, 200)} 200`} preserveAspectRatio="none">
            <polyline fill="none" stroke="var(--success)" strokeWidth="2" points={assessmentResults.map((r, i) => `${i * 50 + 25},${200 - (r.overallScore / 100) * 180}`).join(' ')} />
            {assessmentResults.map((r, i) => (
              <g key={i}>
                <circle cx={i * 50 + 25} cy={200 - (r.overallScore / 100) * 180} r="4" fill="var(--success)" />
                <text x={i * 50 + 25} y={200 - (r.overallScore / 100) * 180 - 10} textAnchor="middle" fill="var(--text-secondary)" fontSize="10">{r.overallScore}</text>
              </g>
            ))}
          </svg>
        </div>
      )}

      <h3 className="section-title">Session History</h3>
      <div className="session-log">
        {sessions.slice().reverse().slice(0, 20).map((s, i) => (
          <div key={i} className="session-log-item">
            <span className="log-date">{new Date(s.date).toLocaleDateString()}</span>
            <span className="log-routine">{s.routineName}</span>
            <span className="log-score">{s.mobilityScore || 0}</span>
          </div>
        ))}
      </div>
    </>
  );
}

// ======== MEDIA GALLERY VIEW ========
function MediaGalleryView() {
  const [mediaItems, setMediaItems] = useState([]);
  const [loadingData, setLoadingData] = useState(true);

  useEffect(() => {
    async function loadData() {
      const items = await getMedia();
      setMediaItems(items);
      setLoadingData(false);
    }
    loadData();
  }, []);

  if (loadingData) return <div className="empty-state"><p>Loading media...</p></div>;

  return (
    <>
      <h2 className="section-title">Media Gallery</h2>
      {mediaItems.length === 0 ? (
        <div className="empty-state">
          <p>No media captured yet. Complete sessions or assessments to see snapshots here.</p>
        </div>
      ) : (
        <div className="media-grid">
          {mediaItems.map(item => (
            <div key={item.id} className="media-item">
              {item.signed_url && (
                <img src={item.signed_url} alt={item.media_type || 'Snapshot'} />
              )}
              <div className="media-item-info">
                <div className="media-date">{new Date(item.created_at).toLocaleDateString()}</div>
                <div className="media-label">{(item.media_type || 'snapshot').replace(/_/g, ' ')}</div>
                {item.metadata?.routineId && <div className="media-date">Routine: {item.metadata.routineId}</div>}
                {item.metadata?.assessmentId && <div className="media-date">Assessment: {item.metadata.assessmentId}</div>}
              </div>
            </div>
          ))}
        </div>
      )}
    </>
  );
}

// ======== SETTINGS VIEW ========
function SettingsView({ profile, onUpdateProfile, onNavigate }) {
  const [confirmClear, setConfirmClear] = useState(false);
  const areas = [
    { id: 'neck', label: 'Neck', icon: '🦴' }, { id: 'shoulders', label: 'Shoulders', icon: '💪' },
    { id: 'upper_back', label: 'Upper Back', icon: '🔄' }, { id: 'lower_back', label: 'Lower Back', icon: '🦴' },
    { id: 'hips', label: 'Hips', icon: '🦵' }, { id: 'knees', label: 'Knees', icon: '🦿' },
    { id: 'ankles_wrists', label: 'Ankles/Wrists', icon: '🤸' },
  ];

  const togglePainArea = (id) => {
    const current = profile?.painAreas || [];
    const updated = current.includes(id) ? current.filter(x => x !== id) : [...current, id];
    onUpdateProfile({ painAreas: updated });
  };

  const handleExport = async () => {
    const data = await exportData();
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'stretchvision-data.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleClear = async () => {
    if (confirmClear) { await clearAllData(); window.location.reload(); }
    else { setConfirmClear(true); setTimeout(() => setConfirmClear(false), 3000); }
  };

  return (
    <>
      <h2 className="section-title">Settings</h2>
      <div className="settings-section">
        <h3>Pain & Stiffness Areas</h3>
        <div className="body-map">
          {areas.map(a => (
            <button key={a.id} className={`body-map-item ${profile?.painAreas?.includes(a.id) ? 'selected' : ''}`} onClick={() => togglePainArea(a.id)}>
              <div className="body-icon">{a.icon}</div>
              {a.label}
            </button>
          ))}
        </div>
        <button className="btn btn-secondary btn-sm" style={{ marginTop: '12px' }} onClick={() => onNavigate('pain')}>
          Open Pain Log
        </button>
      </div>
      <div className="settings-section">
        <h3>Preferences</h3>
        <div className="setting-row">
          <div><label>Dark Theme</label><div className="setting-desc">Use dark color scheme</div></div>
          <button className={`toggle ${profile?.theme !== 'light' ? 'active' : ''}`} onClick={() => onUpdateProfile({ theme: profile?.theme === 'light' ? 'dark' : 'light' })} />
        </div>
        <div className="setting-row">
          <div><label>Audio Cues</label><div className="setting-desc">Announce stretch transitions and form corrections</div></div>
          <button className={`toggle ${profile?.audioEnabled ? 'active' : ''}`} onClick={() => onUpdateProfile({ audioEnabled: !profile?.audioEnabled })} />
        </div>
      </div>
      <div className="settings-section">
        <h3>Data</h3>
        <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
          <button className="btn btn-secondary" onClick={handleExport}>Export Data (JSON)</button>
          <button className={`btn ${confirmClear ? 'btn-danger' : 'btn-secondary'}`} onClick={handleClear}>
            {confirmClear ? 'Click again to confirm' : 'Clear All Data'}
          </button>
        </div>
      </div>
    </>
  );
}

// ======== UTILS ========
function formatTime(seconds) {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${s.toString().padStart(2, '0')}`;
}
