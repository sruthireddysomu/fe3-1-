const { MongoClient } = require('mongodb');

async function projectNameAndMarks() {
  const uri = 'mongodb://localhost:27017'; // Update if needed
  const client = new MongoClient(uri);

  try {
    await client.connect();
    const db = client.db('school');
    const students = db.collection('students');

    // 🎯 Project only name and marks fields, sort by marks descending
    const projectedStudents = await students
      .find({}, { projection: { name: 1, marks: 1, _id: 0 } }) // _id: 0 to exclude _id
      .sort({ marks: -1 }) // Optional: sort by marks descending
      .toArray();

    console.log('📋 Students (name and marks only):');
    projectedStudents.forEach((student, index) => {
      console.log(`${index + 1}. Name: ${student.name}, Marks: ${student.marks}`);
    });

  } catch (error) {
    console.error('❌ Error projecting fields:', error);
  } finally {
    await client.close();
    console.log('🔒 Connection closed');
  }
}

projectNameAndMarks();
