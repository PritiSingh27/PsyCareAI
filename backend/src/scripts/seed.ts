import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import { connectDB } from "../config/db.config.js";
import { env } from "../config/env.js";
import { logger } from "../utils/logger.js";
import { User } from "../models/user.model.js";
import { DoctorProfile } from "../models/doctor.model.js";
import { Assessment } from "../models/assessment.model.js";

const seedDatabase = async () => {
  try {
    logger.info("🌱 Starting Database Seeding...");
    await connectDB();

    // 1. Clear existing seed collections
    await User.deleteMany({});
    await DoctorProfile.deleteMany({});
    await Assessment.deleteMany({});

    logger.info("🧹 Existing collections cleared.");

    // 2. Create System Admin
    const adminPasswordHash = await bcrypt.hash(env.SEED_ADMIN_PASSWORD, 12);
    const adminUser = await User.create({
      name: "System Administrator",
      email: env.SEED_ADMIN_EMAIL.toLowerCase(),
      passwordHash: adminPasswordHash,
      role: "system_admin",
      status: "active",
    });
    logger.info(`✅ System Admin created: ${adminUser.email}`);

    // 3. Create Sample Doctor
    const doctorPasswordHash = await bcrypt.hash("Doctor@123456", 12);
    const doctorUser = await User.create({
      name: "Dr. Sarah Jenkins",
      email: "doctor@psycare.ai",
      passwordHash: doctorPasswordHash,
      role: "doctor",
      status: "active",
      profile: {
        age: 38,
        gender: "Female",
        phone: "+1 555-019-2834",
      },
    });

    const doctorProfile = await DoctorProfile.create({
      userId: doctorUser._id,
      licenseNumber: "MD-987654",
      specialization: "Clinical Psychology & Psychiatry",
      verified: true,
      bio: "Board-certified psychiatrist with over 10 years of experience in cognitive behavioral therapy, anxiety disorders, and depressive illness management.",
    });

    logger.info(`✅ Doctor created: ${doctorUser.email} (License: ${doctorProfile.licenseNumber})`);

    // 4. Create Sample Active Assessment (10 Questions - mix of scale & boolean)
    const sampleAssessment = await Assessment.create({
      title: "Comprehensive Mental Health & Wellbeing Evaluation (PHQ-9 & GAD-7)",
      description: "A 10-question screening assessment designed to detect markers of anxiety, mood disorders, stress levels, and emotional wellness.",
      version: 1,
      isActive: true,
      questions: [
        {
          text: "Have you had little interest or pleasure in doing things over the past 2 weeks?",
          type: "scale",
          options: ["Not at all", "Several days", "More than half the days", "Nearly every day"],
          weight: 1,
        },
        {
          text: "Have you felt down, depressed, or hopeless?",
          type: "scale",
          options: ["Not at all", "Several days", "More than half the days", "Nearly every day"],
          weight: 1,
        },
        {
          text: "Have you experienced sudden attacks of intense fear, panic, or anxiety?",
          type: "boolean",
          options: ["No", "Yes"],
          weight: 2,
        },
        {
          text: "Have you experienced trouble falling or staying asleep, or sleeping too much?",
          type: "scale",
          options: ["Not at all", "Several days", "More than half the days", "Nearly every day"],
          weight: 1,
        },
        {
          text: "Have you felt tired or had very little energy throughout the day?",
          type: "scale",
          options: ["Not at all", "Several days", "More than half the days", "Nearly every day"],
          weight: 1,
        },
        {
          text: "Have you had a poor appetite or experienced overeating?",
          type: "scale",
          options: ["Not at all", "Several days", "More than half the days", "Nearly every day"],
          weight: 1,
        },
        {
          text: "Have you had thoughts that you would be better off dead, or of hurting yourself in any way?",
          type: "boolean",
          options: ["No", "Yes"],
          weight: 4,
        },
        {
          text: "Have you felt nervous, anxious, or on edge?",
          type: "scale",
          options: ["Not at all", "Several days", "More than half the days", "Nearly every day"],
          weight: 1,
        },
        {
          text: "Have you found yourself unable to stop or control persistent worrying?",
          type: "scale",
          options: ["Not at all", "Several days", "More than half the days", "Nearly every day"],
          weight: 1,
        },
        {
          text: "Do emotional difficulties significantly interfere with your work, family, or social life?",
          type: "boolean",
          options: ["No", "Yes"],
          weight: 2,
        },
      ],
    });

    logger.info(`✅ Sample Assessment created: "${sampleAssessment.title}" (${sampleAssessment.questions.length} questions)`);

    logger.info("🎉 Database Seeding Completed Successfully.");
    await mongoose.connection.close();
    process.exit(0);
  } catch (error) {
    logger.error("❌ Database Seeding Failed:", error);
    process.exit(1);
  }
};

seedDatabase();
