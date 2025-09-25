const { MongoClient } = require('mongodb');

async function deleteLowScoringStudents() {
  const uri = 'mongodb://localhost:27017'; // Update if needed
  const client = new MongoClient(uri);

  try {
    await client.connect();
    const db = client.db('school');
    const students = db.collection('students');

    // 🧹 Delete all students with marks < 60
    const result = await students.deleteMany({ marks: { $lt: 60 } });

    console.log(`✅ Deleted ${result.deletedCount} student(s) with marks below 60.`);

  } catch (error) {
    console.error('❌ Error deleting students:', error);
  } finally {
    await client.close();
    console.log('🔒 Connection closed');
  }
}

deleteLowScoringStudents();
