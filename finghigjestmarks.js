const { MongoClient } = require('mongodb');

async function findHighScoringStudents() {
  const uri = 'mongodb://localhost:27017'; // Update if needed
  const client = new MongoClient(uri);

  try {
    await client.connect();
    const db = client.db('school');
    const students = db.collection('students');

    // 🔍 Find students where marks > 80
    const highScorers = await students.find({ marks: { $gt: 80 } }).toArray();

    console.log('🏆 Students with marks > 80:');
    highScorers.forEach((student, index) => {
      console.log(`${index + 1}.`, student);
    });

  } catch (error) {
    console.error('❌ Error finding high scorers:', error);
  } finally {
    await client.close();
    console.log('🔒 Connection closed');
  }
}

findHighScoringStudents();
