const { MongoClient } = require('mongodb');

async function updateBranchForCSEStudents() {
  const uri = 'mongodb://localhost:27017'; // Update if needed
  const client = new MongoClient(uri);

  try {
    await client.connect();
    const db = client.db('school');
    const students = db.collection('students');

    // 🔁 Update all students where branch is "CSE"
    const result = await students.updateMany(
      { branch: 'CSE' },
      { $set: { branch: 'Computer Science' } }
    );

    console.log(`✅ Updated ${result.modifiedCount} student(s) from CSE to Computer Science.`);

  } catch (error) {
    console.error('❌ Error updating branch:', error);
  } finally {
    await client.close();
    console.log('🔒 Connection closed');
  }
}

updateBranchForCSEStudents();
