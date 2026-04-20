// scripts/seed.ts
import { initializeApp } from 'firebase/app';
import { getFirestore, doc, setDoc } from 'firebase/firestore';

// Stub generic config (in a real scenario, this runs with Admin SDK or real config)
const firebaseConfig = {
  projectId: "swasthyaid-demo"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

const seedData = async () => {
  console.log('Seeding demo data into SwasthyaID Firestore...');

  // 1. Seed Workers
  const workers = [
    { healthId: "MI3946", name: "Mohammed Imran", aadhaarLast4: "3946", district: "Mumbai", origin: "Maharashtra", blood: "B+", language: "bn", uid: "worker-uid-1" },
    { healthId: "MI2946", name: "Minhaj Islam", aadhaarLast4: "2946", district: "Delhi", origin: "Delhi", blood: "O+", language: "hi", uid: "worker-uid-2" },
    { healthId: "MI6401", name: "Mihail Patra", aadhaarLast4: "6401", district: "Chennai", origin: "Tamil Nadu", blood: "A+", language: "ta", uid: "worker-uid-3" },
  ];

  for (const worker of workers) {
    await setDoc(doc(db, 'workers', worker.healthId), worker);
    console.log(`Created worker: ${worker.name}`);
  }

  // 2. Seed Doctors
  const doctors = [
    { doctorId: "DL-12345-2021", name: "Dr. Sarah Thomas", type: "government", specialization: "General", hospitalName: "AIIMS Delhi", uid: "doc-uid-1" },
    { doctorId: "MH-08763-2025", name: "Dr. Ajeesh Kumar", type: "government", specialization: "Pediatrics", hospitalName: "Tata Memorial Mumbai", uid: "doc-uid-2" },
    { doctorId: "PVTHPTL-123", name: "Dr. Lathika Menon", type: "private", specialization: "ENT", hospitalName: "Sunrise Clinic Bengal", uid: "doc-uid-3" },
  ];

  for (const docUser of doctors) {
    await setDoc(doc(db, 'doctors', docUser.uid), docUser);
    console.log(`Created doctor: ${docUser.name}`);
  }

  // 3. Seed Admins
  const admin = { uid: "admin-uid-1", name: "National Health Director", role: "national_admin", state: null };
  await setDoc(doc(db, 'admin_users', admin.uid), admin);
  console.log(`Created admin: ${admin.name}`);

  console.log('Seeding complete! ✨');
};

seedData().catch(console.error);
