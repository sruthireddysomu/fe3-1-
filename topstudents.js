const { MongoClient } = require('mongodb');

async function findTopStudents() {
  const uri = 'mongodb://localhost:27017'; // Update if needed
  const client = new MongoClient(uri);

  try {
    await client.connect();
    const db = client.db('school');
    const students = db.collection('students');

    // 🥇 Find top 3 students sorted by marks descending
    const topStudents = await students
      .find({})
      .sort({ marks: -1 }) // Sort by marks descending
      .limit(3)            // Limit to top 3
      .toArray();

    console.log('🏆 Top 3 students by marks:');
    topStudents.forEach((student, index) => {
      console.log(`${index + 1}. Name: ${student.name}, Marks: ${student.marks}`);
    });

  } catch (error) {
    console.error('❌ Error finding top students:', error);
  } finally {
    await client.close();
    console.log('🔒 Connection closed');
  }
}

findTopStudents();
