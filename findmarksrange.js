const { MongoClient } = require('mongodb');

async function findStudentsInRange() {
  const uri = 'mongodb://localhost:27017'; // Update if needed
  const client = new MongoClient(uri);

  try {
    await client.connect();
    const db = client.db('school');
    const students = db.collection('students');

    // 🔍 Find students where marks are between 70 and 90 (inclusive)
    const studentsInRange = await students.find({
      marks: { $gte: 70, $lte: 90 }
    }).toArray();

    console.log('📊 Students with marks between 70 and 90:');
    studentsInRange.forEach((student, index) => {
      console.log(`${index + 1}.`, student);
    });

  } catch (error) {
    console.error('❌ Error finding students:', error);
  } finally {
    await client.close();
    console.log('🔒 Connection closed');
  }
}

findStudentsInRange();
