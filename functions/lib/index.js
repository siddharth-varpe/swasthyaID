"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.detectHealthRisks = exports.healthChatbot = exports.summarizeMedicalRecord = void 0;
const functions = require("firebase-functions");
const admin = require("firebase-admin");
// Initialize Firebase Admin globally
admin.initializeApp();
// Mock AI endpoint implementation
exports.summarizeMedicalRecord = functions.https.onCall(async (data, context) => {
    // Ensure user is authenticated
    if (!context.auth) {
        throw new functions.https.HttpsError('unauthenticated', 'Endpoint requires authentication');
    }
    const { record, language } = data;
    if (!record) {
        throw new functions.https.HttpsError('invalid-argument', 'Medical record data is required');
    }
    // Uses server-side Gemini API key: process.env.GEMINI_API_KEY
    // Simplified mock return for demo structure purposes
    return {
        success: true,
        summary: `[${language.toUpperCase()}] This is an AI-generated summary of your recent visit. Make sure to take your prescriptions on time.`
    };
});
exports.healthChatbot = functions.https.onCall(async (data, context) => {
    if (!context.auth)
        throw new functions.https.HttpsError('unauthenticated', 'Endpoint requires authentication');
    const { message } = data;
    return {
        success: true,
        reply: `I understand your message: "${message}". Please consult a local healthcare provider if you have severe symptoms.`
    };
});
// Used by Admin Dashboard
exports.detectHealthRisks = functions.https.onCall(async (data, context) => {
    const adminDoc = await admin.firestore().collection('admin_users').doc(context.auth?.uid || '').get();
    if (!adminDoc.exists)
        throw new functions.https.HttpsError('permission-denied', 'Only Admins can run risk analysis');
    const { district } = data;
    return {
        district,
        riskLevel: 'medium',
        outbreakAlert: 'Slight increase in viral fevers detected.',
        timestamp: new Date().toISOString()
    };
});
//# sourceMappingURL=index.js.map