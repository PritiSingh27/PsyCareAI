import React, { createContext, useState, useEffect } from "react";

export const AppContext = createContext();

// Helper to load from localStorage
const loadState = (key, defaultValue) => {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : defaultValue;
  } catch (e) {
    return defaultValue;
  }
};

// Helper to save to localStorage
const saveState = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    console.error("Error saving state to localStorage", e);
  }
};

export const AppContextProvider = ({ children }) => {
  // 1. Users Database
  const [users, setUsers] = useState(() => loadState("psycare_users", [
    { 
      id: "u1", 
      name: "Jane Doe", 
      email: "patient@psycare.com", 
      password: "password123", 
      role: "patient", 
      avatar: "https://api.dicebear.com/7.x/adventurer/svg?seed=Jane",
      phone: "+91 98765 43210",
      age: "24",
      gender: "Female",
      status: "active"
    },
    { 
      id: "u2", 
      name: "Dr. Sarah Jenkins", 
      email: "doctor@psycare.com", 
      password: "password123", 
      role: "doctor", 
      avatar: "https://api.dicebear.com/7.x/adventurer/svg?seed=Sarah", 
      specialization: "Clinical Psychologist", 
      experience: "8 years", 
      rating: 4.9, 
      reviews: 124, 
      price: "₹499", 
      bio: "Specialist in anxiety, depression, and cognitive behavioral therapy (CBT).",
      phone: "+91 91234 56789",
      qualification: "M.Phil Clinical Psychology",
      medicalRegistrationNumber: "PR12345",
      hospital: "Fortis Mind Clinic",
      status: "active" 
    },
    { 
      id: "u3", 
      name: "Dr. Arvinder Singh", 
      email: "singh@psycare.com", 
      password: "password123", 
      role: "doctor", 
      avatar: "https://api.dicebear.com/7.x/adventurer/svg?seed=Arvinder", 
      specialization: "Psychiatrist", 
      experience: "12 years", 
      rating: 4.8, 
      reviews: 98, 
      price: "₹999", 
      bio: "Expert in neurodevelopmental disorders and pharmacotherapy for emotional wellness.",
      phone: "+91 92345 67890",
      qualification: "MD Psychiatry",
      medicalRegistrationNumber: "MC98765",
      hospital: "Max Healthcare",
      status: "active"
    },
    { 
      id: "u4", 
      name: "Admin Manager", 
      email: "admin@psycare.com", 
      password: "password123", 
      role: "admin", 
      avatar: "https://api.dicebear.com/7.x/adventurer/svg?seed=Admin",
      status: "active" 
    }
  ]));

  // 2. Active User Session
  const [currentUser, setCurrentUser] = useState(() => {
    return loadState("psycare_current_user", null);
  });

  // 3. Doctors Registry (Stateful to support approved doctors)
  const [doctors, setDoctors] = useState(() => loadState("psycare_doctors", [
    {
      id: "d1",
      userId: "u2",
      name: "Dr. Sarah Jenkins",
      specialization: "Clinical Psychologist",
      experience: "8 years",
      rating: 4.9,
      reviews: 124,
      price: "₹499",
      avatar: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=300",
      availability: ["Mon 9:00 AM", "Mon 11:30 AM", "Tue 2:00 PM", "Wed 10:00 AM", "Fri 4:00 PM"],
      bio: "Dr. Sarah specializes in Cognitive Behavioral Therapy (CBT) and helping clients manage stress, anxiety, and general life transitions with warmth and empathy."
    },
    {
      id: "d2",
      userId: "u3",
      name: "Dr. Arvinder Singh",
      specialization: "Psychiatrist",
      experience: "12 years",
      rating: 4.8,
      reviews: 98,
      price: "₹999",
      avatar: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=300",
      availability: ["Tue 10:00 AM", "Tue 11:00 AM", "Wed 3:00 PM", "Thu 9:00 AM", "Thu 1:00 PM"],
      bio: "Dr. Singh has extensive experience in clinical psychiatry, specializing in mood regulation, PTSD therapy, and medical management of anxiety disorders."
    },
    {
      id: "d3",
      name: "Dr. Meera Alok",
      specialization: "Therapist & Counselor",
      experience: "6 years",
      rating: 4.7,
      reviews: 74,
      price: "₹699",
      avatar: "https://images.unsplash.com/photo-1594824813573-246434de83fb?auto=format&fit=crop&q=80&w=300",
      availability: ["Mon 3:00 PM", "Wed 1:00 PM", "Wed 2:30 PM", "Thu 4:00 PM", "Fri 10:00 AM"],
      bio: "Meera is dedicated to mindfulness-based stress reduction and relationship counseling, offering support to young professionals navigating career burnout."
    },
    {
      id: "d4",
      name: "Dr. Marcus Vance",
      specialization: "Neuropsychiatrist",
      experience: "15 years",
      rating: 4.9,
      reviews: 162,
      price: "₹1499",
      avatar: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=300",
      availability: ["Mon 10:00 AM", "Tue 4:00 PM", "Thu 11:00 AM", "Fri 1:00 PM", "Fri 2:00 PM"],
      bio: "Dr. Vance is a double-board certified neuropsychiatrist focusing on cognitive rehabilitation, ADHD management, and advanced behavioral therapies."
    }
  ]));

  // 4. Mood Logs
  const [moodLogs, setMoodLogs] = useState(() => loadState("psycare_moods", [
    { id: "m-1", patientId: "u1", date: "2026-07-01", mood: "happy", intensity: 4, notes: "Had a productive day, feeling positive." },
    { id: "m-2", patientId: "u1", date: "2026-07-02", mood: "neutral", intensity: 3, notes: "Balanced workday with slight fatigue." },
    { id: "m-3", patientId: "u1", date: "2026-07-03", mood: "anxious", intensity: 2, notes: "Felt nervous about upcoming milestone." },
    { id: "m-4", patientId: "u1", date: "2026-07-04", mood: "happy", intensity: 5, notes: "Took a long walk in the evening, feeling refreshed." }
  ]));

  // 5. Assessments
  const [assessments, setAssessments] = useState(() => loadState("psycare_assessments", [
    {
      id: "as-1",
      patientId: "u1",
      date: "2026-07-01",
      score: 14,
      riskLevel: "Medium",
      probabilities: { anxiety: 62, depression: 48, stress: 58, panic: 30 },
      responses: [2, 1, 2, 2, 1, 1, 2, 1, 1, 1]
    }
  ]));

  // 6. Appointments Database
  const [appointments, setAppointments] = useState(() => loadState("psycare_appointments", [
    {
      id: "apt-1",
      patientId: "u1",
      patientName: "Jane Doe",
      doctorId: "d1",
      doctorName: "Dr. Sarah Jenkins",
      date: "2026-07-08",
      time: "11:30 AM",
      status: "accepted",
      notes: "Follow-up consultation to check on coping mechanisms.",
      riskLevel: "Medium"
    },
    {
      id: "apt-2",
      patientId: "u1",
      patientName: "Jane Doe",
      doctorId: "d2",
      doctorName: "Dr. Arvinder Singh",
      date: "2026-07-12",
      time: "9:00 AM",
      status: "pending",
      notes: "",
      riskLevel: "High"
    }
  ]));

  // 7. Chatbot History
  const [chatHistory, setChatHistory] = useState(() => loadState("psycare_chats", [
    { id: "c-1", sender: "ai", text: "Hello! I am your PsyCare AI companion. How are you feeling today?", timestamp: "10:30 AM" }
  ]));

  // Save changes automatically
  useEffect(() => {
    saveState("psycare_users", users);
  }, [users]);

  useEffect(() => {
    saveState("psycare_current_user", currentUser);
  }, [currentUser]);

  useEffect(() => {
    saveState("psycare_doctors", doctors);
  }, [doctors]);

  useEffect(() => {
    saveState("psycare_moods", moodLogs);
  }, [moodLogs]);

  useEffect(() => {
    saveState("psycare_assessments", assessments);
  }, [assessments]);

  useEffect(() => {
    saveState("psycare_appointments", appointments);
  }, [appointments]);

  useEffect(() => {
    saveState("psycare_chats", chatHistory);
  }, [chatHistory]);

  // Auth Operations
  const login = (email, password) => {
    const foundUser = users.find(
      u => u.email.toLowerCase() === email.toLowerCase() && 
      u.password === password
    );
    if (!foundUser) {
      throw new Error("Invalid email or password.");
    }
    
    // Check doctor verification status
    if (foundUser.role === "doctor" && foundUser.status === "pending_verification") {
      throw new Error("Your account is pending verification by our clinical administration.");
    }

    if (foundUser.status === "blocked") {
      throw new Error("Your account has been suspended by administration.");
    }

    const sessionUser = {
      id: foundUser.id,
      name: foundUser.name,
      email: foundUser.email,
      role: foundUser.role,
      avatar: foundUser.avatar,
      specialization: foundUser.specialization,
      experience: foundUser.experience,
      status: foundUser.status
    };
    setCurrentUser(sessionUser);
    localStorage.setItem("token", `psycare-jwt-token-${foundUser.id}-${foundUser.role}`);
    return sessionUser;
  };

  const register = (fields) => {
    const { name, email, password, role = "patient" } = fields;
    
    if (role === "admin" || role === "system_admin") {
      throw new Error("Administrative account registration is restricted.");
    }

    const exists = users.some(u => u.email.toLowerCase() === email.toLowerCase());
    if (exists) {
      throw new Error("User with this email already exists.");
    }

    const newUserId = `u${users.length + 1}`;
    const assignedRole = role === "doctor" ? "doctor" : "patient";
    
    let newUser = {
      id: newUserId,
      name,
      email,
      password,
      role: assignedRole,
      avatar: `https://api.dicebear.com/7.x/adventurer/svg?seed=${encodeURIComponent(name)}`,
      status: assignedRole === "doctor" ? "pending_verification" : "active"
    };

    if (assignedRole === "patient") {
      newUser.phone = fields.phone || "";
      newUser.age = fields.age || "";
      newUser.gender = fields.gender || "";
    } else if (assignedRole === "doctor") {
      newUser.phone = fields.phone || "";
      newUser.qualification = fields.qualification || "";
      newUser.specialization = fields.specialization || "";
      newUser.experience = fields.experience || "";
      newUser.medicalRegistrationNumber = fields.medicalRegistrationNumber || "";
      newUser.hospital = fields.hospital || "";
      newUser.bio = `Specialist in ${fields.specialization} with ${fields.experience} of experience.`;
      newUser.price = fields.specialization?.includes("Psychiatrist") ? "₹999" : "₹499";
    }

    setUsers(prev => [...prev, newUser]);
    
    // Auto-login only for patients. Doctors need verification.
    if (assignedRole === "patient") {
      const sessionUser = {
        id: newUser.id,
        name: newUser.name,
        email: newUser.email,
        role: newUser.role,
        avatar: newUser.avatar,
        status: newUser.status
      };
      setCurrentUser(sessionUser);
      localStorage.setItem("token", `psycare-jwt-token-${newUser.id}-${newUser.role}`);
      return sessionUser;
    } else {
      return { ...newUser, pendingVerification: true };
    }
  };

  const logout = () => {
    setCurrentUser(null);
    localStorage.removeItem("token");
    localStorage.removeItem("psycare_current_user");
  };

  // Admin approves registered doctor
  const approveDoctor = (userId) => {
    setUsers(prev => prev.map(u => {
      if (u.id === userId && u.role === "doctor") {
        return { ...u, status: "active" };
      }
      return u;
    }));

    // Retrieve full doctor info to add to active doctors registry
    const docUser = users.find(u => u.id === userId);
    if (docUser) {
      const newDoc = {
        id: `d${doctors.length + 1}`,
        userId: docUser.id,
        name: docUser.name,
        specialization: docUser.specialization || "Psychologist",
        experience: docUser.experience || "5 years",
        rating: 4.8,
        reviews: 1,
        price: docUser.price || "₹499",
        avatar: docUser.avatar,
        availability: ["Mon 10:00 AM", "Wed 2:00 PM", "Fri 4:00 PM"],
        bio: docUser.bio || "Certified mental health expert."
      };
      setDoctors(prev => {
        // Prevent duplicate registries
        if (prev.some(d => d.userId === userId)) return prev;
        return [...prev, newDoc];
      });
    }
  };

  // Mood Tracking (Patient Isolated, Single Daily Entry Editable)
  const addMoodLog = (mood, intensity = 3, notes = "", date = new Date().toISOString().split("T")[0]) => {
    const patientId = currentUser?.id || "u1";
    const cleanDate = date;
    const newLog = { 
      id: `m_${patientId}_${cleanDate}`,
      patientId, 
      date: cleanDate, 
      mood, 
      intensity: Number(intensity) || 3, 
      notes 
    };
    setMoodLogs(prev => {
      const filtered = prev.filter(log => !(log.patientId === patientId && log.date === cleanDate));
      return [...filtered, newLog].sort((a, b) => new Date(a.date) - new Date(b.date));
    });
  };

  // Assessment Scoring & Prediction Logic
  const addAssessment = (answers) => {
    const score = answers.reduce((sum, val) => sum + val, 0);
    
    let riskLevel = "Low";
    if (score >= 18) riskLevel = "High";
    else if (score >= 8) riskLevel = "Medium";

    const qAnxiety = (answers[0] + answers[1] + answers[2]) / 9;
    const qDepression = (answers[3] + answers[4] + answers[5]) / 9;
    const qStress = (answers[6] + answers[7]) / 6;
    const qPanic = (answers[8] + answers[9]) / 6;

    const baseMul = score / 30;
    
    const probabilities = {
      anxiety: Math.min(98, Math.max(10, Math.round((qAnxiety * 60 + baseMul * 40)))),
      depression: Math.min(98, Math.max(10, Math.round((qDepression * 60 + baseMul * 40)))),
      stress: Math.min(98, Math.max(10, Math.round((qStress * 60 + baseMul * 40)))),
      panic: Math.min(98, Math.max(5, Math.round((qPanic * 60 + baseMul * 40))))
    };

    const newAssessment = {
      id: `as-${Date.now()}`,
      patientId: currentUser?.id || "u1",
      date: new Date().toISOString().split("T")[0],
      score,
      riskLevel,
      probabilities,
      responses: answers
    };

    setAssessments(prev => [...prev, newAssessment]);
    return newAssessment;
  };

  // Book Appointment
  const bookAppointment = (doctorId, date, time) => {
    const doctor = doctors.find(d => d.id === doctorId);
    const latestAssessment = assessments.filter(a => a.patientId === currentUser?.id).pop();
    const riskLevel = latestAssessment ? latestAssessment.riskLevel : "Low";

    const newApt = {
      id: `apt-${Date.now()}`,
      patientId: currentUser?.id || "u1",
      patientName: currentUser?.name || "Jane Doe",
      doctorId,
      doctorName: doctor ? doctor.name : "Specialist",
      date,
      time,
      status: "pending",
      notes: "",
      riskLevel
    };

    setAppointments(prev => [newApt, ...prev]);
    return newApt;
  };

  // Update Appointment (Accept, Reject, Write Notes)
  const updateAppointmentStatus = (id, status, notes = "") => {
    setAppointments(prev => prev.map(apt => {
      if (apt.id === id) {
        return {
          ...apt,
          status,
          notes: notes !== "" ? notes : apt.notes
        };
      }
      return apt;
    }));
  };

  // Chatbot Operations
  const sendChatMessage = (text) => {
    const userMsg = { id: `c-${Date.now()}`, sender: "user", text, timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) };
    setChatHistory(prev => [...prev, userMsg]);

    setTimeout(() => {
      let replyText = "";
      const lower = text.toLowerCase();

      if (lower.includes("stressed") || lower.includes("stress")) {
        replyText = "I understand you are experiencing stress. Managing workloads and taking deep breaths can help. I highly recommend taking our 2-minute clinical Mental Health Assessment so I can understand your situation better and provide tailored insights. Would you like to start the assessment now?";
      } else if (lower.includes("depressed") || lower.includes("sad") || lower.includes("lonely")) {
        replyText = "I hear you, and I want you to know you aren't alone. Emotional distress is valid. PsyCare AI offers assessment tools to evaluate depression levels. Please consider taking our Mental Health Assessment, or booking a consultation with Dr. Sarah Jenkins directly for professional, empathetic support.";
      } else if (lower.includes("anxious") || lower.includes("panic")) {
        replyText = "Anxiety can feel very overwhelming in the body. Try a quick box breathing exercise: inhale for 4 seconds, hold for 4, exhale for 4, and hold for 4. If you have chronic anxiety, taking our Mental Health Assessment can map out your risk scores.";
      } else if (lower.includes("suicide") || lower.includes("die") || lower.includes("kill myself")) {
        replyText = "⚠️ CRITICAL ALERT: Please know that you are not alone, and there is help available immediately. If you are in crisis, please click the red EMERGENCY SOS button on your dashboard to connect with the national suicide helpline, find a nearby hospital, or alert emergency services. We care about you.";
      } else if (lower.includes("hi") || lower.includes("hello")) {
        replyText = "Hello! I am your AI mental health assistant. How are you feeling today? You can share your feelings, and we can discuss exercises, take a mental health assessment, or book an appointment with a doctor.";
      } else {
        replyText = "Thank you for sharing that with me. Journaling your emotions and tracking them daily builds resilience. You can explore our Mood Tracker or complete a Questionnaire under the Assessment section to get a detailed condition probability analysis.";
      }

      const aiMsg = {
        id: `c-${Date.now() + 1}`,
        sender: "ai",
        text: replyText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setChatHistory(prev => [...prev, aiMsg]);
    }, 1000);
  };

  const clearSession = () => {
    localStorage.clear();
    setMoodLogs([
      { date: "2026-06-29", mood: "happy", notes: "Had a great team sync today, feeling very productive." },
      { date: "2026-06-30", mood: "neutral", notes: "A bit tired, but overall fine." },
      { date: "2026-07-01", mood: "sad", notes: "Felt slightly overwhelmed with tasks and personal goals." },
      { date: "2026-07-02", mood: "anxious", notes: "Slept poorly, nervous about upcoming milestone." },
      { date: "2026-07-03", mood: "happy", notes: "Took a long walk in the evening, feeling refreshed." },
      { date: "2026-07-04", mood: "neutral", notes: "Resting today, catching up on reading." }
    ]);
    setAssessments([
      {
        id: "as-1",
        patientId: "u1",
        date: "2026-07-01",
        score: 14,
        riskLevel: "Medium",
        probabilities: { anxiety: 62, depression: 48, stress: 58, panic: 30 },
        responses: [2, 1, 2, 2, 1, 1, 2, 1, 1, 1]
      }
    ]);
    setAppointments([
      {
        id: "apt-1",
        patientId: "u1",
        patientName: "Jane Doe",
        doctorId: "d1",
        doctorName: "Dr. Sarah Jenkins",
        date: "2026-07-08",
        time: "11:30 AM",
        status: "accepted",
        notes: "Follow-up consultation to check on coping mechanisms.",
        riskLevel: "Medium"
      },
      {
        id: "apt-2",
        patientId: "u1",
        patientName: "Jane Doe",
        doctorId: "d2",
        doctorName: "Dr. Arvinder Singh",
        date: "2026-07-12",
        time: "9:00 AM",
        status: "pending",
        notes: "",
        riskLevel: "High"
      }
    ]);
    setChatHistory([
      { id: "c-1", sender: "ai", text: "Hello! I am your PsyCare AI companion. How are you feeling today?", timestamp: "10:30 AM" }
    ]);
    const defaultPatient = { id: "u1", name: "Jane Doe", email: "patient@psycare.com", role: "patient", avatar: "https://api.dicebear.com/7.x/adventurer/svg?seed=Jane" };
    setCurrentUser(defaultPatient);
  };

  return (
    <AppContext.Provider
      value={{
        users,
        currentUser,
        doctors,
        moodLogs,
        assessments,
        appointments,
        chatHistory,
        login,
        register,
        logout,
        approveDoctor,
        addMoodLog,
        addAssessment,
        bookAppointment,
        updateAppointmentStatus,
        sendChatMessage,
        clearSession
      }}
    >
      {children}
    </AppContext.Provider>
  );
};
