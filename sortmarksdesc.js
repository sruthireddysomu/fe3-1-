const { MongoClient } = require('mongodb');

async function sortStudentsByMarksDesc() {
  const uri = 'mongodb://localhost:27017'; // Update if needed
  const client = new MongoClient(uri);

  try {
    await client.connect();
    const db = client.db('school');
    const students = db.collection('students');

    // 📊 Find all students sorted by marks descending
    const sortedStudents = await students
      .find({})
      .sort({ marks: -1 }) // -1 for descending order
      .toArray();

    console.log('🏅 Students sorted by marks (high to low):');
    sortedStudents.forEach((student, index) => {
      console.log(`${index + 1}. Name: ${student.name}, Marks: ${student.marks}`);
    });

  } catch (error) {
    console.error('❌ Error sorting students:', error);
  } finally {
    await client.close();
    console.log('🔒 Connection closed');
  }
}

sortStudentsByMarksDesc();
